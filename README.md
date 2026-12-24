# Velora website

English at `/`, Arabic at `/ar/`. Pages: home, Egyptian Abayas project, three working demos, privacy. Plain HTML, CSS and JavaScript with no dependencies to install.

## Change something
1. Edit the source:
   - Home and project text in both languages, and the Arabic WhatsApp messages: `src/content.mjs`
   - Demo text in both languages: `src/demos/*.mjs`
   - Privacy page: `src/privacy.mjs` (keep it true if the site starts collecting anything)
   - Phone, email and web address: `config.json`
   - Look: `static/base.css` (shared), `static/home.css`, and one file per demo
2. Build: `node src/build.mjs`
3. Preview: `node serve.mjs`, then open http://localhost:4180/
4. Publish: commit, then `git push origin HEAD:main`. GitHub Pages serves the `docs` folder at https://veloracairo.github.io/ within a few minutes.

`static/google*.html` proves to Google Search Console that the site is yours. Keep it.

Do not edit `docs/` by hand; every build replaces it. Pictures in `static/img` are screenshots of the real pages in each language, so retake them if a demo's look changes.

Fonts: Mona Sans (English) and IBM Plex Sans Arabic, both under the SIL Open Font License. 3D: three.js, MIT License.
