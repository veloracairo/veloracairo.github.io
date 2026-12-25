# Velora website

Arabic at `/` (the default), English at `/en/`. Old `/ar/` links forward to the Arabic page. Pages: home, Egyptian Abayas project, three working demos, privacy, offline. It installs on a phone like an app. The pages are plain HTML, CSS and JavaScript; the live 3D opening (three.js) and scroll motion (GSAP) are bundled from `src/motion`.

First time on a computer: install Node, then run `npm install` in this folder.

## Change something
1. Edit the source:
   - Home page text in both languages: `src/home.mjs`
   - Install steps, tabs, offline and update messages: `src/app-text.mjs`
   - Project text and the Arabic WhatsApp messages: `src/content.mjs`
   - 3D scene and scroll motion: `src/motion/scene.mjs`, `src/motion/scroll.mjs`
   - Demo text in both languages: `src/demos/*.mjs`
   - Privacy page: `src/privacy.mjs` (keep it true if the site starts collecting anything)
   - Phone, email and web address: `config.json`
   - Look: `static/base.css` (shared), `static/home.css`, and one file per demo
2. Build: `npm run build`
3. Preview: `npm run preview`, then open http://localhost:4180/
4. Publish: commit, then `git push origin HEAD:main`. GitHub Pages serves the `docs` folder at https://veloracairo.github.io/ within a few minutes.

`static/google*.html` proves to Google Search Console that the site is yours. Keep it.

## Phone app
`src/sw.js` saves the home page and pages already opened, so they work offline, and shows an Update button when a new version is live. Icons and launch pictures are in `static/app`; `tools/art.mjs` draws them again. People who ask for reduced motion, or whose phone cannot run 3D, get still pictures.

Do not edit `docs/` by hand; every build replaces it. Pictures in `static/img` are screenshots of the real pages in each language, so retake them if a demo's look changes.

Fonts: Mona Sans (English) and IBM Plex Sans Arabic, both under the SIL Open Font License. 3D: three.js, MIT License. Motion: GSAP, standard no-charge license.
