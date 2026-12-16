import type { APIRoute } from 'astro';
import { features } from '../config';
import { languages, localePath, type Lang } from '../i18n/ui';

/** The public pages, without the language prefix. Notes are not here yet: they need their own entries when they open. */
const pages = ['/', '/uses/', ...(features.blog ? ['/blog/'] : [])];

// One entry for each page and language, with its translations, so search engines show the right language
export const GET: APIRoute = ({ site }) => {
  const langs = Object.keys(languages) as Lang[];
  const urls = pages.flatMap((page) =>
    langs.map((lang) => {
      const alternates = langs.map((other) => `    <xhtml:link rel="alternate" hreflang="${other}" href="${new URL(localePath(other, page), site)}"/>`);
      return `  <url>\n    <loc>${new URL(localePath(lang, page), site)}</loc>\n${alternates.join('\n')}\n  </url>`;
    }),
  );
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
