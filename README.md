# Patunela Pet Explorer

Free web app by Patunela: parks, vets and local news for dog and cat owners in the Netherlands (NL/EN). Installable on the phone (PWA) and usable offline.

Published with GitHub Pages. History and backup: Patunela's main repository (`pet-explorer/`).

## Local news (`noticias.json`)

News can change without a new version of the app. Every item needs both languages (`title`/`title_nl`, `text`/`text_nl`), an https `source`, the `date` of that source, `reviewed`, `reviewBy` (reminder for us, not shown) and `until` (the app hides the item after that day). Run `node tools/check-news.mjs` before publishing.

## New version of the app

Raise `CACHE` in `sw.js` and the `?v=` numbers in `sw.js` and `index.html`. Park drawings live in `mapas/` and stay on the phone between versions: a changed drawing needs a new file name, and `mapH` in `data.js` is its height at 1080 px wide.
