import './style.css';
import { createStore, holdToOpen, nextLevel, pickSpread, say, sleep, tone } from '@kids/kit';
import { LEVELS, MAX_LEVEL, guessAt, judge, levelById, position, type Outcome } from './levels';

interface Trial {
  l: number; // level
  e: number; // error, as a fraction of the line
  ok: boolean; // caught on this try
  t: number; // timestamp
}

interface Profile {
  id: string;
  avatar: string;
  level: number;
  rounds: number;
  trials: Trial[];
}

interface State {
  profiles: Profile[];
  voice: boolean;
}

const AVATARS = ['🐱', '🐶', '🦊', '🐼', '🐰', '🦉'];
const AGE_BANDS = [
  { label: '3-4', level: 1 },
  { label: '5-6', level: 3 },
  { label: '7-8', level: 5 },
  { label: '9-10', level: 7 },
];
const ROUND_LENGTH = 8;
const MAX_ROUND_LENGTH = 10; // a round grows a little when missed numbers come back
const ROUNDS_PER_SITTING = 3;
const KEPT_TRIALS = 400;

const FROG = `<svg viewBox="0 0 100 80" aria-hidden="true"><ellipse cx="50" cy="50" rx="40" ry="28" fill="#43a047"/><circle cx="30" cy="22" r="13" fill="#43a047"/><circle cx="70" cy="22" r="13" fill="#43a047"/><circle cx="30" cy="21" r="7" fill="#fff"/><circle cx="70" cy="21" r="7" fill="#fff"/><circle cx="31" cy="22" r="3.5" fill="#222"/><circle cx="71" cy="22" r="3.5" fill="#222"/><path d="M32 56 Q50 70 68 56" stroke="#1b5e20" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`;
const FLY = `<svg viewBox="0 0 40 30" aria-hidden="true"><ellipse cx="13" cy="10" rx="10" ry="6" fill="#fff" stroke="#90a4ae"/><ellipse cx="27" cy="10" rx="10" ry="6" fill="#fff" stroke="#90a4ae"/><ellipse cx="20" cy="18" rx="9" ry="7" fill="#37474f"/></svg>`;

const store = createStore<State>('kids.lily-line.v1', { profiles: [], voice: true });
const app = document.querySelector<HTMLDivElement>('#app')!;
const $ = <T extends HTMLElement>(selector: string) => app.querySelector<T>(selector)!;
const speak = (text: string) => say(text, store.get().voice);

let sittingRounds = 0;
/** Each screen gets a fresh token, so animations from a screen the child has left stop quietly. */
let screen = {};

function show(html: string): object {
  app.innerHTML = html;
  screen = {};
  return screen;
}

function saveProfile(profile: Profile): void {
  const state = store.get();
  store.set({ ...state, profiles: state.profiles.map((p) => (p.id === profile.id ? profile : p)) });
}

// ---------- Home ----------

function showHome(): void {
  const { profiles } = store.get();
  show(`<main class="home">
    <h1>Lily Line</h1>
    <div class="big frog-art">${FROG}</div>
    <div class="row">
      ${profiles.map((p) => `<button class="avatar" data-id="${p.id}" aria-label="Play as ${p.avatar}">${p.avatar}</button>`).join('')}
      ${profiles.length < AVATARS.length ? `<button class="avatar add" id="add" aria-label="Add a player">+</button>` : ''}
    </div>
    <button class="grownups" id="grownups">Grown-ups: press and hold</button>
  </main>`);
  for (const button of app.querySelectorAll<HTMLElement>('.avatar[data-id]')) {
    button.addEventListener('click', () => {
      const profile = store.get().profiles.find((p) => p.id === button.dataset.id);
      if (profile) startRound(profile);
    });
  }
  app.querySelector('#add')?.addEventListener('click', showAddPlayer);
  holdToOpen($('#grownups'), showGrownups);
}

function showAddPlayer(): void {
  const used = new Set(store.get().profiles.map((p) => p.avatar));
  show(`<main class="home">
    <h2>Who is playing?</h2>
    <div class="row" id="avatars">
      ${AVATARS.filter((a) => !used.has(a)).map((a) => `<button class="avatar" data-avatar="${a}">${a}</button>`).join('')}
    </div>
    <h2>How old?</h2>
    <div class="row" id="ages">
      ${AGE_BANDS.map((b) => `<button class="age" data-level="${b.level}">${b.label}</button>`).join('')}
    </div>
    <div class="row"><button class="icon" id="home" aria-label="Back">⌂</button><button class="go" id="start" aria-label="Start" disabled>▶</button></div>
  </main>`);
  let avatar: string | undefined;
  let level: number | undefined;
  const choose = (group: string, onPick: (button: HTMLElement) => void) => {
    for (const button of app.querySelectorAll<HTMLElement>(`${group} button`)) {
      button.addEventListener('click', () => {
        for (const other of app.querySelectorAll(`${group} button`)) other.classList.remove('picked');
        button.classList.add('picked');
        onPick(button);
        $<HTMLButtonElement>('#start').disabled = !(avatar && level);
      });
    }
  };
  choose('#avatars', (b) => (avatar = b.dataset.avatar));
  choose('#ages', (b) => (level = Number(b.dataset.level)));
  $('#home').addEventListener('click', showHome);
  $('#start').addEventListener('click', () => {
    if (!avatar || !level) return;
    const profile: Profile = { id: String(Date.now()), avatar, level, rounds: 0, trials: [] };
    const state = store.get();
    store.set({ ...state, profiles: [...state.profiles, profile] });
    startRound(profile);
  });
}

// ---------- Play ----------

function startRound(profile: Profile): void {
  const level = levelById(profile.level);
  const queue = pickSpread(level.pool, ROUND_LENGTH);
  const results: Outcome[] = [];
  const broughtBack = new Set<number>();
  let index = 0;
  let busy = false;

  const at = (value: number) => `style="--p:${position(level, value)}"`;
  const pads = level.pads
    ? Array.from({ length: level.max - level.min + 1 }, (_, i) => `<div class="pad" data-value="${level.min + i}" ${at(level.min + i)}></div>`).join('')
    : '';
  const me = show(`<main class="play ${level.pads ? 'with-pads' : ''}">
    <header>
      <button class="icon" id="home" aria-label="Home">⌂</button>
      <button class="prompt" id="prompt" aria-label="Hear the number again"><span id="target"></span><span class="speaker">🔊</span></button>
      <div class="dots" id="dots"></div>
    </header>
    <div class="pond" id="pond">
      <div class="msg" id="msg"></div>
      <div class="line" id="line"></div>
      ${pads}
      ${level.ticks.map((v) => `<div class="tick" ${at(v)}></div>`).join('')}
      ${level.labels.map((v) => `<div class="label" ${at(v)}>${v}</div>`).join('')}
      <div class="fly" id="fly" hidden>${FLY}</div>
      <div class="frog" id="frog" ${at(Math.max(level.min, 0))}><div class="hop">${FROG}</div></div>
    </div>
  </main>`);
  const frog = $('#frog');
  const fly = $('#fly');
  const left = () => me !== screen;

  const renderDots = () => {
    $('#dots').innerHTML = queue.map((_, i) => `<i class="${results[i] ?? (i === index ? 'now' : '')}"></i>`).join('');
  };
  const hopTo = (value: number) => {
    frog.style.setProperty('--p', String(position(level, value)));
    const hop = frog.querySelector<HTMLElement>('.hop')!;
    hop.classList.remove('jump');
    void hop.offsetWidth; // restart the animation
    hop.classList.add('jump');
    tone(330, 0.12);
  };
  const present = () => {
    const target = queue[index]!;
    $('#target').textContent = target.label;
    $('#msg').textContent = '';
    fly.hidden = true;
    for (const pad of app.querySelectorAll('.pad.counted')) pad.classList.remove('counted');
    renderDots();
    speak(`Hop to ${target.spoken}`);
  };
  /** Light up the pads one by one from 1 to the target, the counting-on step from the board-game studies. */
  const countPads = async (value: number) => {
    for (let v = 1; v <= value; v++) {
      app.querySelector(`.pad[data-value="${v}"]`)?.classList.add('counted');
      tone(300 + v * 40, 0.1);
      await sleep(140);
      if (left()) return;
    }
  };

  const play = async (guess: number) => {
    busy = true;
    const target = queue[index]!;
    hopTo(guess);
    await sleep(750);
    if (left()) return;

    const { error, outcome } = judge(level, target, guess);
    fly.style.setProperty('--p', String(position(level, target.value)));
    fly.dataset.label = target.label;
    fly.hidden = false;
    if (level.pads) await countPads(target.value);
    if (left()) return;

    if (outcome === 'catch') {
      tone(660, 0.12);
      tone(880, 0.2, 0.12);
      $('#msg').textContent = 'Yum!';
    } else {
      // No buzzer: the frog simply hops on to where the number really lives (rule 3).
      $('#msg').textContent = outcome === 'close' ? 'So close!' : 'There it is!';
      await sleep(600);
      if (left()) return;
      hopTo(target.value);
      await sleep(750);
      if (left()) return;
    }

    results[index] = outcome;
    profile.trials = [...profile.trials, { l: level.id, e: error, ok: outcome === 'catch', t: Date.now() }].slice(-KEPT_TRIALS);
    saveProfile(profile);
    // A missed number comes back a few turns later, once (retrieval practice).
    if (outcome === 'miss' && !broughtBack.has(target.value) && queue.length < MAX_ROUND_LENGTH) {
      broughtBack.add(target.value);
      queue.splice(Math.min(queue.length, index + 3), 0, target);
    }
    renderDots();
    await sleep(1000);
    if (left()) return;

    index++;
    if (index >= queue.length) return showRoundEnd(profile, results);
    present();
    busy = false;
  };

  $('#pond').addEventListener('pointerdown', (event) => {
    if (busy) return;
    const rect = $('#line').getBoundingClientRect();
    void play(guessAt(level, (event.clientX - rect.left) / rect.width));
  });
  $('#prompt').addEventListener('click', () => speak(`Hop to ${queue[index]!.spoken}`));
  $('#home').addEventListener('click', showHome);
  present();
}

function showRoundEnd(profile: Profile, results: Outcome[]): void {
  const caught = results.filter((r) => r === 'catch').length;
  const played = levelById(profile.level);
  const next = nextLevel(profile.level, caught, results.length, 1, MAX_LEVEL);
  const movedUp = next > profile.level;
  profile.level = next;
  profile.rounds++;
  saveProfile(profile);
  sittingRounds++;
  const enough = sittingRounds >= ROUNDS_PER_SITTING;

  show(`<main class="home">
    <div class="big frog-art ${enough ? 'asleep' : ''}">${FROG}</div>
    <div class="flies" aria-label="${caught} of ${results.length} caught">
      ${results.map((r) => `<span class="${r === 'catch' ? '' : 'away'}">${FLY}</span>`).join('')}
    </div>
    <p class="news">${enough ? 'The frog is full. See you next time!' : movedUp ? 'A new pond!' : ''}</p>
    <div class="row">
      <button class="icon" id="home" aria-label="Home">⌂</button>
      ${enough ? '' : `<button class="go" id="again" aria-label="Play again">▶</button>`}
    </div>
    <aside class="talk"><b>Grown-up question</b>${played.talk}</aside>
  </main>`);
  tone(523, 0.15);
  tone(659, 0.15, 0.15);
  tone(784, 0.3, 0.3);
  speak(
    enough
      ? `You caught ${caught} flies. The frog is full. See you next time!`
      : `You caught ${caught} flies.${movedUp ? ' You found a new pond!' : ''}`,
  );
  $('#home').addEventListener('click', showHome);
  app.querySelector('#again')?.addEventListener('click', () => startRound(profile));
}

// ---------- Grown-ups ----------

const percent = (fraction: number) => `${Math.round(fraction * 100)}%`;
const mean = (values: number[]) => values.reduce((sum, v) => sum + v, 0) / values.length;

function showGrownups(): void {
  const { profiles, voice } = store.get();
  const card = (p: Profile) => {
    const rows = LEVELS.map((level) => {
      const trials = p.trials.filter((t) => t.l === level.id);
      if (trials.length === 0) return '';
      const errors = trials.map((t) => t.e);
      return `<tr><td>${level.id}</td><td>${level.min} to ${level.max}</td><td>${trials.length}</td>
        <td>${percent(trials.filter((t) => t.ok).length / trials.length)}</td>
        <td>${percent(mean(errors))}</td><td>${percent(mean(errors.slice(-10)))}</td></tr>`;
    }).join('');
    return `<section class="card" data-id="${p.id}">
      <h2>${p.avatar} <small>${p.rounds} rounds played</small></h2>
      <p>Pond <button data-step="-1" aria-label="Easier">−</button> <b>${p.level}</b> of ${MAX_LEVEL}
        <button data-step="1" aria-label="Harder">+</button>
        <button class="danger" data-delete>Remove player</button></p>
      ${rows ? `<table><tr><th>Pond</th><th>Line</th><th>Tries</th><th>Caught</th><th>Average miss</th><th>Last 10</th></tr>${rows}</table>` : '<p>No rounds played yet.</p>'}
    </section>`;
  };
  show(`<main class="grown">
    <header><button class="icon" id="home" aria-label="Home">⌂</button><h1>For grown-ups</h1></header>
    <p>"Average miss" is how far from the right spot the taps land, as a share of the whole line.
      Learning shows up as "Last 10" falling below the average. The pond changes by itself:
      up after a round with 80% caught, down after 40% or less.</p>
    <label class="toggle"><input type="checkbox" id="voice" ${voice ? 'checked' : ''}> Speak the numbers aloud</label>
    ${profiles.map(card).join('') || '<p>No players yet.</p>'}
    <p class="fine">Nothing leaves this device. No accounts, adverts or tracking.</p>
  </main>`);
  $('#home').addEventListener('click', showHome);
  $<HTMLInputElement>('#voice').addEventListener('change', (event) => {
    store.set({ ...store.get(), voice: (event.target as HTMLInputElement).checked });
  });
  for (const section of app.querySelectorAll<HTMLElement>('.card')) {
    const profile = profiles.find((p) => p.id === section.dataset.id)!;
    for (const button of section.querySelectorAll<HTMLElement>('[data-step]')) {
      button.addEventListener('click', () => {
        profile.level = levelById(profile.level + Number(button.dataset.step)).id;
        saveProfile(profile);
        showGrownups();
      });
    }
    section.querySelector('[data-delete]')!.addEventListener('click', () => {
      if (!confirm(`Remove ${profile.avatar} and all their progress?`)) return;
      const state = store.get();
      store.set({ ...state, profiles: state.profiles.filter((p) => p.id !== profile.id) });
      showGrownups();
    });
  }
}

showHome();

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  void navigator.serviceWorker.register('./sw.js');
}
