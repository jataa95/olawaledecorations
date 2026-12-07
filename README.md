# Olawale Decorations Ltd.

Website for Olawale Decorations Ltd. (Interior & Exterior Designing, Abeokuta). Built with Next.js 16 and Tailwind CSS 4.

```bash
npm install
npm run dev
```

Business details (phone, WhatsApp, email, address, socials) live in `data/site.js`. The contact form sends to WhatsApp or email once one of those is filled in.

## Pages

- `/` landing page: video hero, featured reels, services, process, FAQ
- `/works` filterable video projects (`?c=ceilings`, `living`, `stairs`, `joinery`, `exteriors`, `commercial`, `onsite`) plus the photo gallery
- `/services`, `/about`, `/contact` (enquiry form → WhatsApp or email)

## Project videos

Project reels live in `public/projects/` as `od-XX.mp4` (full clip, muted), `od-XX-loop.mp4` (6-second preview) and `od-XX.webp` (poster). Titles, categories and descriptions are in `projects` in `data/site.js`. To add one, encode the three files the same way and add an entry.
