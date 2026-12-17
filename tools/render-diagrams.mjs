// Renders docs/diagrams/*.mmd to PNG and syntax-checks every Mermaid block in docs/**/*.md.
// Run with: npm run diagrams
// Needs a Chromium or Chrome binary; set CHROME_PATH if it is not at the default below.
import puppeteer from 'puppeteer-core';
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const docs = new URL('../docs/', import.meta.url).pathname;
const diagrams = join(docs, 'diagrams');
const mermaidPath = createRequire(import.meta.url).resolve('mermaid/dist/mermaid.min.js');

const markdownFiles = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return name === 'archive' ? [] : markdownFiles(path);
    return name.endsWith('.md') ? [path] : [];
  });

const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH ?? '/snap/bin/chromium',
  headless: true,
  args: ['--no-sandbox'],
});
const page = await browser.newPage();
await page.setViewport({ width: 2400, height: 1600, deviceScaleFactor: 2 });
// The page is built in memory, so the browser never has to read local files.
await page.setContent('<body style="margin:0;background:#fff"><div id="out" style="display:inline-block;padding:16px;background:#fff"></div></body>');
await page.addScriptTag({ content: readFileSync(mermaidPath, 'utf8') });
await page.evaluate(() => mermaid.initialize({ startOnLoad: false, theme: 'neutral', securityLevel: 'loose' }));

let counter = 0;
/** Returns an error message, or null when the diagram rendered into #out at its natural size. */
const render = (code) =>
  page.evaluate(async (code, id) => {
    try {
      const { svg } = await mermaid.render(id, code);
      const out = document.querySelector('#out');
      out.innerHTML = svg;
      const el = out.querySelector('svg');
      const box = el.viewBox.baseVal;
      const width = Math.max(box.width, 300);
      el.style.maxWidth = 'none';
      el.setAttribute('width', width);
      el.setAttribute('height', (box.height * width) / box.width);
      return null;
    } catch (error) {
      return String(error.message ?? error).slice(0, 300);
    }
  }, code, `d${counter++}`);

let failures = 0;
for (const file of readdirSync(diagrams).filter((f) => f.endsWith('.mmd')).sort()) {
  const error = await render(readFileSync(join(diagrams, file), 'utf8'));
  if (error) {
    failures++;
    console.log('FAIL', file, error);
    continue;
  }
  writeFileSync(join(diagrams, file.replace('.mmd', '.png')), await (await page.$('#out')).screenshot());
  console.log('ok  ', file);
}
for (const file of markdownFiles(docs)) {
  const blocks = [...readFileSync(file, 'utf8').matchAll(/```mermaid\n([\s\S]*?)```/g)].map((m) => m[1]);
  for (const [index, code] of blocks.entries()) {
    const error = await render(code);
    if (error) {
      failures++;
      console.log('FAIL', relative(docs, file), `block ${index + 1}`, error);
    }
  }
  if (blocks.length) console.log('checked', blocks.length, 'embedded diagram(s) in', relative(docs, file));
}
await browser.close();
process.exit(failures ? 1 : 0);
