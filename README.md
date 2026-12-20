# Scholarship Prep

A phone-first practice app for 13+ scholarship exams. It is a static PWA with no build step and no server. Progress is stored on the phone in `localStorage`.

## Run locally

```sh
cd app && python3 -m http.server 8765
# open http://localhost:8765, or http://<this-mac's-LAN-IP>:8765 from an iPhone on the same Wi-Fi
```

Icons are regenerated with `node tools/make-icons.mjs`.

## Deploy

Live at https://ilyap.github.io/scholarship-prep/ (GitHub Pages, served from the `gh-pages` branch = the contents of `app/`).
After committing to `main`, publish with:

```sh
git subtree push --prefix app origin gh-pages
```

Bump `CACHE` in `app/sw.js` when you deploy, so installed phones pick up the new version on their next launch (or the one after).

## Structure

```
app/
  index.html, styles.css, manifest.webmanifest, sw.js (offline cache)
  js/
    main.js        router, home, progress + parent report, settings
    store.js       progress: spaced-repetition items, daily stats, append-only attempt log
    check.js       answer checking (accent-strict, punctuation/case-lenient, [a|b] answer patterns)
    tasks.js       task types: typed, intro card, gap-fill, multiple choice, translation, word bank
    session.js     runs a list of tasks, re-asks misses once, shows a summary
    subjects/
      french/      index.js (screens + daily mix) and content: vocab, verbs, gapfill, translation, reading, writing
```

To add a subject, create `js/subjects/<id>/index.js` exporting `{ id, name, icon, route(parts, ctx), stats(), startDaily? }`. Then register it in the `SUBJECTS` array in `main.js`.

## Content conventions

- **Vocab:** one line per word, `français (note) = english; alt; alt`. Item IDs come from the French word, so lines can be reordered.
- **Gap-fill:** `Quand j'{étais} (être) petit…`. Use `{a|b}` for alternative answers.
- **Translation:** patterns where `[a|b]` means alternatives and `[a|]` means optional. Case and punctuation are ignored.
- Gap-fill and translation IDs are a hash of the sentence text. Editing a sentence resets its progress, which is fine.

## Spaced repetition

There are 6 Leitner boxes, with intervals of 0, 1, 3, 7, 14 and 30 days. A wrong answer goes back to box 0 and is re-asked later in the same session. A word with only an accent slip stays in its box and comes back tomorrow. A word counts as "learned" at box 3 or above.

## Roadmap

- Parent dashboard: sync the attempt `log` to a small backend and add a parent view with assignments.
- More subjects: Maths (past papers in `materials/`), Geography (essay structure), Latin, History.
- French: listening and dictation using the built-in French voice, pluperfect and subjunctive drills, timed past-paper mode.

`materials/` holds school worksheets. It is git-ignored and must never be published.
