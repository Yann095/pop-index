import { objects } from '../data/objects';
import { universeList } from '../data/universes';

export const prerender = true;

function escapeXml(value: string) {
  return value.replace(/[<>&'\"]/g, (char) => ({
    '<': '&lt;',
    '>': '&gt;',
    '&': '&amp;',
    "'": '&apos;',
    '"': '&quot;',
  }[char] ?? char));
}

export function GET({ site }: { site: URL | undefined }) {
  if (!site) {
    return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<!-- SITE_URL is not configured; sitemap intentionally empty. -->\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"></urlset>\n', {
      headers: { 'Content-Type': 'application/xml; charset=utf-8' },
    });
  }

  const paths = [
    '/',
    '/objects/',
    ...universeList.map((universe) => `/universes/${universe.slug}/`),
    ...objects.map((object) => `/objects/${object.slug}/`),
  ];

  const urls = paths
    .map((path) => `  <url><loc>${escapeXml(new URL(path, site).toString())}</loc></url>`)
    .join('\n');

  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
