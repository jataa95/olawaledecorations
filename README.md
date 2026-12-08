# Olawale Decorations Ltd.

Website for Olawale Decorations Ltd. (Interior & Exterior Designing, Lagos). Built with Next.js 16 (App Router), Tailwind CSS 4 and Lenis smooth scrolling.

```bash
npm install
npm run dev
```

All content (business details, services, projects, photos, FAQ) lives in `data/site.js`. Forms open WhatsApp with the message filled in.

## Pages

- `/` landing page: preloader and video hero, pinned statement, about and trust cards, featured project, where we work, latest projects, services list, chaptered showreel, process panels, principles, site reels, FAQ, call to action
- `/work` all projects (video and photo), filterable (`?c=ceilings`, `living`, `stairs`, `joinery`, `exteriors`, `commercial`, `onsite`)
- `/work/[slug]` one page per project: full clip, specs, overview, related projects
- `/services` the six services, what each includes, the process and the FAQ
- `/gallery` every photo and reel in one wall, with a lightbox
- `/about`, `/contact` (say hello / get a quote → WhatsApp)

`/works` redirects to `/work`.

## Layout

- `app/` pages, `components/` shared UI, `components/home/` landing page sections
- `components/useProgress.js` gives scroll progress (0–1) for sticky and pass-through sections
- `.rv` elements fade up when they enter the screen, see `components/SmoothScroll.js`
- Fonts: Archivo (headings and text) and DM Sans (labels and buttons); colours are in `app/globals.css`

## Project videos

Project reels live in `public/projects/` as `od-XX.mp4` (full clip, muted), `od-XX-loop.mp4` (6-second preview) and `od-XX.webp` (poster). Titles, categories and descriptions are in `projects` in `data/site.js`. To add one, encode the three files the same way and add an entry.

## Photo projects

A project with `photoOnly: true` has no clip; it lists `photos` (names in `public/photos/`, with 900px copies in `public/photos/sm/`). Its first photo is the cover. Any project can list `photos`; they show in a grid with a viewer on its page and in the gallery.

## Hero video

`public/hero/` holds `hero-wide.mp4` (1920x1080: three portrait panels side by side), `hero-wide-720.mp4` (same at 720p, for screens up to 1100px wide), `hero-tall.mp4` (1080x1920, phones) and a poster for each. All are cut from one walkthrough, slowed to half speed, stabilised and looped through crossfades.
