# Olawale Decorations Ltd.

Website for Olawale Decorations Ltd. (Interior & Exterior Designing, Abeokuta). Built with Next.js 16 (App Router), Tailwind CSS 4 and Lenis smooth scrolling.

```bash
npm install
npm run dev
```

All content (business details, services, projects, photos, FAQ) lives in `data/site.js`. Forms open WhatsApp with the message filled in.

## Pages

- `/` landing page: scroll-driven hero, intro, services carousel, work stack, principles slider, gallery teaser, FAQ, project strip
- `/work` all video projects, filterable (`?c=ceilings`, `living`, `stairs`, `joinery`, `exteriors`, `commercial`, `onsite`), grid or list view
- `/work/[slug]` one page per project: reel, brief, scope, related projects
- `/services` the six services, the process and the full FAQ
- `/gallery` every photo and reel in one wall, with a lightbox
- `/about`, `/contact` (brief form → WhatsApp)

`/works` redirects to `/work`.

## Layout

- `app/` pages, `components/` shared UI, `components/home/` landing page sections
- `components/useProgress.js` gives scroll progress (0–1) for sticky and pass-through sections
- `.rv` (fade up) and `.rise` (clipped headline) animate in when they enter the screen, see `components/SmoothScroll.js`

## Project videos

Project reels live in `public/projects/` as `od-XX.mp4` (full clip, muted), `od-XX-loop.mp4` (6-second preview) and `od-XX.webp` (poster). Titles, categories and descriptions are in `projects` in `data/site.js`. To add one, encode the three files the same way and add an entry.
