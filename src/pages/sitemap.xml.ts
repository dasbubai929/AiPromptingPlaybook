import type { APIRoute } from 'astro';
import { generateSitemapXml } from '../lib/sitemap';

export const GET: APIRoute = async () => {
  return new Response(generateSitemapXml(), {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
};
