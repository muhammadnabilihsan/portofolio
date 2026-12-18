import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { siteConfig } from '../data/site';

export const GET: APIRoute = async () => {
  const works = await getCollection('works');
  const slugs = [...new Set(works.map((entry) => entry.data.slugId))];
  const lastmod = new Date().toISOString().split('T')[0];

  const pairs = [
    { id: '/', en: '/en/', priority: '1.0' },
    ...slugs.map((slug) => ({
      id: `/karya/${slug}/`,
      en: `/en/works/${slug}/`,
      priority: '0.8',
    })),
  ];

  const urlNodes = pairs.flatMap(({ id, en, priority }) => {
    const idUrl = new URL(id, siteConfig.siteUrl).toString();
    const enUrl = new URL(en, siteConfig.siteUrl).toString();
    const links = `    <xhtml:link rel="alternate" hreflang="id" href="${idUrl}" />
    <xhtml:link rel="alternate" hreflang="en" href="${enUrl}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${idUrl}" />`;

    return [
      `  <url>
    <loc>${idUrl}</loc>
    <lastmod>${lastmod}</lastmod>
    <priority>${priority}</priority>
${links}
  </url>`,
      `  <url>
    <loc>${enUrl}</loc>
    <lastmod>${lastmod}</lastmod>
    <priority>${priority}</priority>
${links}
  </url>`,
    ];
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urlNodes.join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
