import type { APIRoute } from 'astro';
import { locales, path, routes } from '../data';

export function getStaticPaths() {
  return process.env.SITE_URL ? [{ params: { feed: 'sitemap' } }] : [];
}

export const GET: APIRoute = ({ site }) => {
  const urls = locales.flatMap(locale => routes.map(route =>
    '<url><loc>' + new URL(path(locale, route), site).href.replaceAll('&', '&amp;') + '</loc></url>',
  ));
  return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + urls.join('') + '</urlset>', {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
