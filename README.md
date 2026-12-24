# Velora website

Arabic home page, English version (`/en/`) and three interactive demos. Plain HTML, CSS and JavaScript, no dependencies.

## Change something
1. Edit the file:
   - Text in both languages: `src/content.mjs`
   - Phone, email, name, web address: `config.json`
   - Colours and layout: `static/styles.css`
   - Demos: `src/demos/`
   - Images: `static/img/`
2. Build: `node src/build.mjs`
3. Look at it: `node serve.mjs`, then open http://localhost:4180/
4. Publish: commit and push. GitHub Pages serves the `docs` folder.

Do not edit `docs` by hand: each build replaces it.

## Personal preview links
`?shop=NAME&type=TYPE` opens the page with that name on the shop sign. Types: `food`, `clinic`, `salon`, `store`, `workshop`.

## Fonts
Rakkas and Alexandria, both under the SIL Open Font License.
