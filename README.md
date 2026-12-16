# Vocal Exercises

A piano-backed practice app with 169 exercises in six practice areas. The look follows the Grade 5 deck style: one solid color fills each screen, content sits on off-white clay blocks, and headings sit on a deep ink pill in that color. The **Night** switch in the header changes every screen to a deep canvas in the same color; the choice is saved in this browser. The app uses the locally bundled Nunito typeface.

## Practice

General Warmups has six technique-based banks: Fundamentals, Intervals, Agility, Pentatonic Runs, Major Scale Runs, and Other Scales. Former genre studies retain their notes and rhythms and are organized by pitch content. Intervals ends with the Gen Alpha melody (4 down to 7, then 3 down to 6). Agility runs flow from start to end with no break in the middle, plus eight short ornaments, turns, trills, and grace-note approaches. Major Scale Runs includes major arpeggio runs (to the 12th and back, triplet groups, and from the top), and Pentatonic Runs includes the Millennial Whoop (5 and 3 back and forth). Chest Voice, Mix, Head Voice & Falsetto, Belting, and Breath & Sustain add 10 exercises each, with 11 in Breath & Sustain.

Pick an exercise from the list beside the player (above it on phones; the list scrolls on its own), choose a range, then press Play. The piano starts loading as soon as a section opens. Exercises move chromatically through the range. General Warmups uses G2–C5 for Baritone and C3–E5 for Tenor. Training sections use focus-specific presets, with separate remembered adjustments by voice type. Belting adjustments stop at C5. These are app presets, not an assessment of your voice.

Volume defaults to 100%, with a maximum of 250%. Each piano sample is matched to the same peak level at playback, then a gentle compressor, +6 dB make-up gain, and a limiter make the piano much louder without clipping. Existing deliberate volume choices are retained. Six guided Breath & Sustain exercises use seconds or four-beat bars with optional clicks, three rounds and recovery phases, without piano or key changes.

Tempo runs from 40 to 280 BPM, starts at 150 (120 for Breath & Sustain), and each section remembers its own tempo. Switches, exercise choices, and sliders make a short locking sound when they snap into place; sliders also tick softly every 10 steps. Controls include live tempo, metronome, direction, repeats, hold key, sing together or listen-and-echo, breathing gap, and volume. A sustained chord introduces each key. Piano keys also respond to A W S E D F T G Y H U J K. Preferences stay in browser-local storage. No account, microphone, recordings, analytics, or backend is required.

The training studies use common vocal tasks with original note arrangements and instructions. They are not song transcriptions or branded routines. Belting focuses on moderate-volume foundations. Choose a comfortable range for each task. See [practice notes and references](dist/practice-notes.html).

The interface uses a local Latin subset of [Nunito](https://github.com/google/fonts/tree/main/ofl/nunito), distributed under the [SIL Open Font License](dist/fonts/Nunito-OFL.txt).

## Section links

`index.html#warmups`, `#chest`, `#mix`, `#head`, `#belt`, and `#breath` open that section directly. Warmup banks open the same way: `#fundamentals`, `#intervals`, `#agility`, `#pentatonic`, `#major-runs`, `#other-scales`. The iOS Home Screen widget uses these links.

## Run locally

```sh
python3 -m http.server 8000 --directory dist
```

Open http://localhost:8000 and press Play to enable audio. Use a web server rather than opening the HTML directly so the piano samples load.

## GitHub Pages

In Settings → Pages, choose GitHub Actions as the publishing source. The included workflow checks the exercises and deploys `dist` when `main` changes. It also supports manual runs from Actions.

## Checks

Requires Node.js:

```sh
node --test checks/*.test.cjs
```

Checks cover exercise counts and rhythms, range-safe transposition, chromatic routes, sample loading, and live tempo changes.

## Piano sample credits

Salamander Grand Piano by Alexander Holm, licensed under [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). The app bundles 17 unchanged MP3 samples from the [Tone.js audio collection](https://github.com/Tonejs/audio/tree/efd8296360f9526e379bfbe5c1698ff54d6a1d34/salamander), source commit `efd8296360f9526e379bfbe5c1698ff54d6a1d34`. Playback applies pitch shifting, volume, and note-release envelopes. See [original sample documentation](dist/audio/piano/README) and [credits](dist/credits.html).

Source recording: [Salamander Grand Piano V3](https://archive.org/details/SalamanderGrandPianoV3). SFZ v2 remapping by **kinwie**, [repository](https://github.com/sfzinstruments/SalamanderGrandPiano). The app uses the MP3 samples, not the SFZ mapping.

No license for the application source is granted by the sample license.

Changing tempo restarts the current pitched run in the same key when the tempo gesture ends. The open sustain timer counts elapsed seconds until Stop, without a target duration or microphone recording.
