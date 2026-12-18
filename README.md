# Adedoyin Akinsanya — portfolio site

Plain HTML, CSS and a little JavaScript. No build step needed to host it: upload this folder to Netlify, Vercel, GitHub Pages or any static host.

## Add your images
See `IMAGES.md`. Drop files into `images/<project>/` named `cover.jpg`, `01.jpg`, `02.jpg` and so on. Until a file exists the site shows a labelled placeholder.

## Add your CV
Put your PDF at `assets/cv.pdf` (every "My CV" button points there).

## Edit content
All copy lives in `_build/data.mjs` (projects, About text, email, social links). After editing, regenerate the pages with `node _build/build.mjs` (Node 18+). You can also edit the HTML files directly.

## Things to review
- About and Contact copy is drafted from your Behance profile. Check it sounds like you.
- Contact email is set to orangetechwoman@gmail.com (Behance also lists akindoyin800@gmail.com). Change `email` in `_build/data.mjs`.
- Roles, tools and reflections for Naija Nostalgia, Sound of Afrika, When the Ancestors Walk, Koma Wa Ooo and The Platter are drafted wording.
- The contact form opens the visitor's email app (mailto); it does not send from the server.
