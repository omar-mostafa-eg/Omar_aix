<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/header-dark-en-zh.svg">
    <img src="assets/header-light-en-zh.svg" width="100%" alt="Omar_aix — the portfolio of Omar Mostafa">
  </picture>
</p>

<div align="center">

**The compiled single-page portfolio: AI art and visual identity work.**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white&labelColor=08080B)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white&labelColor=08080B)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=08080B&labelColor=08080B)
![build output](https://img.shields.io/badge/contents-build%20output-C8F751?style=flat-square&labelColor=08080B)
![GitHub Pages](https://img.shields.io/badge/hosted%20on-GitHub%20Pages-181717?style=flat-square&logo=github&logoColor=white&labelColor=08080B)

**[Open the live page →](https://omar-mostafa-eg.github.io/Omar_aix/)**

![The portfolio home page: hero, portrait, navigation](preview-home.png)

</div>

## What this is

A one-page portfolio site: a hero, then sections for about, skills, portfolio, certificates, services and contact, with a language switch for English and Chinese.

The page is a compiled front-end build. `index.html` is a small document that mounts the app into a `#root` element and loads one hashed JavaScript bundle and one hashed stylesheet.

This repository holds the build output only. There is no source tree here, so changes are made in the project the build came from and the new export is dropped in, rather than edited by hand.

## What is inside

| File | Role |
| --- | --- |
| `index.html` | the document: metadata, fonts, and the `#root` mount point |
| `index-EjRXs6QX.js` | the compiled app bundle, styles and components included |
| `index-DINYELTz.css` | the compiled stylesheet |
| `portrait.jpg` | the portrait used on the page and in its link previews |
| `preview-home.png` | the screenshot above |

## Run it locally

No build step: open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deployment

Published with GitHub Pages from the `main` branch:

https://omar-mostafa-eg.github.io/Omar_aix/

## On the file names

The bundle and the stylesheet carry a content hash in their names (`index-EjRXs6QX.js`, `index-DINYELTz.css`). A new build produces new names, so `index.html` has to be updated with the new names whenever the export is replaced.
