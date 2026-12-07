import type { HtmlTagDescriptor, Plugin } from 'vite';
import { identity, universities } from '../src/data/identity.ts';

function productionUrl(input?: string) {
  if (!input?.trim()) return undefined;
  const url = new URL(input);
  if (
    url.protocol !== 'https:' ||
    url.username ||
    url.password ||
    url.search ||
    url.hash
  ) {
    throw new Error(
      'SITE_URL must be an absolute HTTPS directory URL without credentials, a query or a fragment.',
    );
  }
  if (!url.pathname.endsWith('/')) url.pathname += '/';
  return url.href;
}

export function siteMetadata(input?: string): Plugin {
  const canonical = productionUrl(input);
  const title = `${identity.name} | Software Engineering Portfolio`;
  const description = `Explore ${identity.name}’s software engineering projects, backend systems and infrastructure experience. Nihat studies computer science at the ${universities.current}.`;
  const image = canonical
    ? new URL('social-preview.png', canonical).href
    : './social-preview.png';
  const imageAlt =
    'Nihat Masimli — Building software. Exploring systems. A wireframe torus knot on a navy grid.';
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: identity.name,
    sameAs: Object.values(identity.social),
    affiliation: { '@type': 'CollegeOrUniversity', name: universities.current },
    alumniOf: { '@type': 'CollegeOrUniversity', name: universities.completed },
    url: canonical,
  };
  const meta = (
    key: 'name' | 'property',
    name: string,
    content: string,
  ): HtmlTagDescriptor => ({ tag: 'meta', attrs: { [key]: name, content } });
  return {
    name: 'portfolio-site-metadata',
    transformIndexHtml() {
      const tags: HtmlTagDescriptor[] = [
        meta('name', 'description', description),
        meta('name', 'robots', canonical ? 'index,follow' : 'noindex,follow'),
        meta('property', 'og:type', 'website'),
        meta('property', 'og:title', title),
        meta('property', 'og:description', description),
        meta('property', 'og:image', image),
        meta('property', 'og:image:alt', imageAlt),
        meta('property', 'og:image:width', '1200'),
        meta('property', 'og:image:height', '630'),
        meta('name', 'twitter:card', 'summary_large_image'),
        meta('name', 'twitter:title', title),
        meta('name', 'twitter:description', description),
        meta('name', 'twitter:image', image),
        meta('name', 'twitter:image:alt', imageAlt),
        {
          tag: 'script',
          attrs: { type: 'application/ld+json' },
          children: JSON.stringify(person).replace(/</g, '\\u003c'),
        },
      ];
      if (canonical)
        tags.push(
          { tag: 'link', attrs: { rel: 'canonical', href: canonical } },
          meta('property', 'og:url', canonical),
        );
      return tags.map((tag) => ({ ...tag, injectTo: 'head' as const }));
    },
    generateBundle() {
      let robots = 'User-agent: *\nAllow: /\n';
      if (canonical) {
        robots += `Sitemap: ${canonical}sitemap.xml\n`;
        const location = canonical
          .replaceAll('&', '&amp;')
          .replaceAll('<', '&lt;');
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${location}</loc></url></urlset>\n`,
        });
      }
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots });
    },
  };
}
