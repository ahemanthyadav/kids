# AI and on-device models: where they could help

Written 2026-11-19. An exploration, not a commitment: nothing here is built or adopted. Claims are
marked **[checked]** (looked up today, through summaries) or **[recall]** (from memory). On-device
AI is moving fast, so device and model details should be re-checked before any build.

## 1. Summary

- **The safest and most valuable use is at build time**, on the workstation: drafting, translating,
  narrating and checking content, always with a person reviewing before it ships. No child's data
  is involved.
- **Small, single-purpose on-device models are worth trying in four places:** detecting speech and
  silence, recognising handwriting, guessing what a drawing is, and speaking generated sentences in
  Indian languages.
- **Recognising young children's speech is not reliable enough to score them.** It can be used for
  coarse, forgiving tasks only.
- **No chatbot or open-ended AI conversation with a child.** Current guidance advises against it
  for young children, and it conflicts with the design rules.
- **Every app must work fully without AI.** On-device generative models run on few devices today.

## 2. Rules for any AI use

These would be added to the design rules if AI is adopted.

1. **On the device or at build time, never the cloud at runtime.** A child's voice, drawings and
   play data never leave the device.
2. **No open-ended conversation between a child and a model.**
3. **Anything a model produces that a child will see or hear is either reviewed by a person
   beforehand, or chosen from a closed, vetted set.** No free generation in front of a child.
4. **A model never judges a child's creative work and never tells a child their speech was wrong.**
   A model's guess may add play ("is it a boat?"), never a verdict.
5. **AI is an enhancement.** Each app works without it, on any device.
6. **No camera.** Microphone and touch only, each with a grown-up's permission.
7. **The grown-up is told** what runs on the device and can switch it off.

## 3. What the guidance and research say

- **Chatbots and young children.** Common Sense Media advises no AI chatbots for children aged
  five and under, because young children cannot reliably tell AI from people. (June 2026)
  **[checked]**
- **UNICEF** describes conversational and companion AI as posing distinct and heightened risks for
  children. (Policy brief, June 2026) **[checked]**
- **A review in *Pediatrics*** (Grundmeier et al., March 2026) found benefits and risks vary by
  age; for the youngest, a chatbot might help language yet distort their understanding of social
  interaction. It recommends a parent stay involved and screen output first. **[checked]**
- **Children's speech is hard for recognisers.** Fine-tuned Whisper reaches about 9% word error on
  a corpus of school-age children's tutoring speech. One secondary summary reports about 85% error
  for kindergartners against 17% for fourth graders with an untuned model; I could not confirm
  those figures in the original paper. **[checked, second figure unconfirmed]**
- **What helps language is a responsive person** (master plan, section 2.5). A model that talks
  with a child in place of a parent works against the plan's own evidence.

## 4. What exists today

### On-device generative models

| Platform | What is available | Limits |
|---|---|---|
| Android | Gemini Nano through ML Kit's GenAI APIs: summarising, rewriting, image description, a general Prompt API, and speech recognition | Best on the Pixel 10 series; a short list of other phones. Foreground only, with a usage quota per app. Language coverage varies by device **[checked]** |
| Chrome on desktop | A built-in Prompt API using Gemini Nano | Desktop only: not Android, not iOS. Needs about 16 GB of memory and 22 GB of free disk **[checked]** |
| iPhone and iPad | Apple's on-device model framework | Recent devices only **[recall]** |
| Any device | Open models (such as the Gemma family) run through a mobile runtime | Downloads of a gigabyte or more; slow on mid-range phones **[recall]** |

A typical family tablet in India is unlikely to run any of these well. That alone rules out
depending on them.

### Small single-purpose models

| Task | Option | Notes |
|---|---|---|
| Speech or silence detection | Small voice-activity models | A few megabytes; language-independent **[recall]** |
| Handwriting recognition | ML Kit Digital Ink Recognition | On-device, about 20 MB per language, 300+ languages. Support for specific Indian scripts was not confirmed today **[checked]** |
| Drawing recognition | A small sketch classifier | Trained on public doodle data **[recall]** |
| Speech recognition, Indian languages | AI4Bharat IndicConformer: all 22 scheduled languages, MIT licence | 600 million parameters, large for a phone. Converted versions for mobile runtimes exist; their licences need checking. Trained on adult speech **[checked]** |
| Speech synthesis, Indian languages | AI4Bharat Indic-TTS (MIT), 13 languages | At least one offline Android app already ships it **[checked]** |

On mobile these plug into the Kotlin stack directly. On the web they would need a browser model
runtime, which I did not verify today. This is a further argument for the separate mobile stack.

## 5. Build-time uses (on the workstation)

The workstation has a capable GPU and the workspace already has an LLM gateway.

| Use | How | Safeguard |
|---|---|---|
| Story drafts and levelling | A model drafts or simplifies stories to a target level and marks the five story parts | An editor approves every story |
| Translation drafts | A model drafts each language's phrases, questions and stories | A native speaker reviews everything; no unreviewed text ships |
| Narration and prompts | Speech models generate audio for languages without a recorded voice | A native speaker listens to every clip; the family's own recording still takes priority |
| Word Garden entries | Draft meanings, mini-stories and sense-check questions | Editor review; answers checked by a second model, then a person |
| Tagging pictures | A vision model proposes region tags for Listen & Colour and Listen & Find | Checked by the generator's own test (each instruction must pick out exactly one region) |
| Stroke data | A model proposes stroke paths from a font's outlines | Speculative; a teacher of the script must correct each one |
| Content checks | A model reads all content for errors, bias and age-appropriateness | In addition to human review, not instead of it |

Cloud models may be used here if wanted, because the material is our own content and contains
nothing about any child.

## 6. On-device uses, by app

| App | Possible on-device AI | Verdict |
|---|---|---|
| 1 Lily Line | None useful | Skip |
| 2 Shape Builder | None useful | Skip |
| 3 Pattern Maker | None useful | Skip |
| 4 Guess & See | Transcribe the child's spoken "why" for the grown-up to read | Later, older children only |
| 5 Path Planner | None useful | Skip |
| 6 Story Steps | Trim silence from recordings; measure speaking time. Later: spot which story parts were mentioned, as a hint to the grown-up | Try the first; the second is an experiment |
| 7 Sound Safari | Check a spoken answer against two or three expected words | Experiment; ages 6-7 only, never to mark wrong |
| 8 Talk Cards | Count conversational turns with a speech detector | Try: better than loudness alone, and nothing is recorded |
| 9 Word Garden | Detect whether the target word was said in the child's sentence | Experiment; forgiving, as a "heard it!" only |
| 10 Story Maker | Captions from narration for the grown-up; a generated title offered to a grown-up | Later |
| 11 What Else? | Guess what a drawing is, playfully | Try: fun, low stakes, never a judgement |
| 12 Trace & Write | Confirm the written symbol is legible, alongside the stroke comparer | Try on Android, if the script is supported |
| 13 Listen & Colour | Speak generated instructions with an on-device voice, avoiding stitched recordings | Try: solves a real problem in languages with complex grammar |
| 14 Stop & Go | None needed; motion sensing is plain signal processing | Skip |
| 15 Listen & Find | Same on-device voice as Listen & Colour | Try together with 13 |
| Grown-ups area | Summarise a child's week in plain words; suggest things to talk about | Later; only on devices with a built-in model, reading numbers the app already holds |

## 7. What not to build

- **A talking companion or tutor** that converses freely with the child.
- **Stories generated live** in front of a child, with nobody having read them.
- **Automatic scoring of retellings, pronunciation or creativity.**
- **Anything using the camera** (face, emotion or posture detection).
- **Personalisation that needs a child's data to leave the device.**

## 8. Suggested experiments, in order

| # | Experiment | Why first | What would count as success |
|---|---|---|---|
| 1 | Build-time story pipeline: draft, level, translate, narrate, with review | Content is the project's main cost | A reviewer accepts most drafts with light edits in two languages |
| 2 | Speech detector in the Recorder | Small, language-independent, useful to four apps | Clean trimming of a child's recordings; a believable turn count |
| 3 | On-device voice for generated sentences in two Indian languages | Unblocks Listen & Colour and Listen & Find | A native speaker finds the speech natural and correct on a mid-range phone |
| 4 | Handwriting recogniser in Trace & Write (Android) | Complements the stroke comparer | Recognises a child's legible symbols and rejects scribbles |
| 5 | Drawing guesser in What Else? | Pure fun | The kids laugh, and nobody feels judged |
| 6 | Child speech recognition, with our own kids' consent and recordings kept on the device | High potential, high uncertainty | Good enough on closed-set answers for ages 6 and up |

## 9. Risks

- **Device spread.** Features that only work on expensive phones split the experience. Rule 5
  keeps them optional.
- **Quality in Indian languages** of every model above is unverified by us, and worse for
  children's voices.
- **Model size.** Speech models add tens to hundreds of megabytes per language to a download.
- **Licences** of converted models are inconsistent and need checking one by one.
- **Wrong guesses can discourage.** A recogniser that mishears a five-year-old teaches them that
  they spoke badly. This is why rule 4 exists.
- **Store rules** for children's apps restrict AI features and data use; to be checked before any
  store release.

## Sources

- ML Kit GenAI APIs overview: https://developers.google.com/ml-kit/genai
- Android on-device inference, July 2026: https://android-developers.googleblog.com/2026/07/android-on-device-inference.html
- Chrome Prompt API: https://developer.chrome.com/docs/ai/prompt-api
- ML Kit Digital Ink Recognition: https://developers.google.com/ml-kit/vision/digital-ink-recognition
- Kid-Whisper (child speech recognition): https://arxiv.org/abs/2309.07927v3
- Secondary summary of child speech error rates by grade: https://voxbooster.com/blog/childrens-speech-recognition-word-error-rate-statistics-2026/
- AI4Bharat IndicConformer: https://huggingface.co/ai4bharat/indic-conformer-600m-multilingual
- Offline Android example using AI4Bharat models: https://huggingface.co/RaunakSaha/echobharat-models
- Common Sense Media, AI chatbots by age: https://www.commonsensemedia.org/articles/ai-chatbots-and-your-child-age-and-stage-guidance
- UNICEF, AI chatbots and companions: https://www.unicef.org/documents/when-ai-becomes-friend-child-rights-risks
- CHOP on the *Pediatrics* review: https://www.chop.edu/news/chop-researchers-emphasize-benefits-and-risks-generative-ai
