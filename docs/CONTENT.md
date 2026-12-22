# Adding or editing a project

Projects live in `src/content/projects/<slug>.md`. The file name is the URL: `/projects/<slug>/`.
The schema is in `src/content.config.ts`; `npm run check` fails if a field is wrong.

## Rules

- **Only verified facts.** If you can't point to the build, the repo, or a design record, leave it out.
- **`status`** must be true today: `in-development`, `vertical-slice`, `build-available`, `complete`, `archived`.
  Leave it out if unsure. Use `statusNote` for one honest sentence of detail.
- **Media `kind`** says what an image is: `gameplay`, `dev-capture`, `environment`, `ui`, `thumbnail`.
  Grey-box or debug shots are `dev-capture` and are labelled as such on the page.
- **Credits:** list templates, marketplace/Fab assets, Mixamo clips and anything else you didn't make.
- `mediaWanted` is a private to-do list. It is never rendered.

## Media

- New images go in `src/assets/projects/<slug>/` and are referenced relatively:
  `src: ../../assets/projects/<slug>/shot.png`. They are converted to AVIF/WebP at build time.
- Legacy images in `public/images/*.jpg` keep their URLs and are never re-encoded.
- Videos: small self-hosted MP4/WebM files go in `public/media/<slug>/` (`provider: file`), or use a
  YouTube/Vimeo embed URL (`provider: youtube`, `src: https://www.youtube-nocookie.com/embed/<id>`).

## Minimal entry

```md
---
title: My Game
summary: One or two sentences.
group: main        # main | other | unity
order: 10
stack: cpp         # cpp | blueprint | unity
engine: { name: Unreal Engine, version: '5.7' }
badge: C++ · UE 5.7
---

Longer description in Markdown.
```
