// The site's public address, for canonical links, the sitemap and share
// cards. On Vercel this is the production domain (a custom domain once one is
// added), so nothing here needs changing when the domain goes live.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl = host ? `https://${host}` : "https://olawaledecorations.vercel.app";
