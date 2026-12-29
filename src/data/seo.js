import { EMAIL, LICENSE, PHONE_HREF } from './site.js';
import { AREAS } from './investigations.js';
import { FAQS } from './content.js';

const NAME = 'William J. Ferland Investigations';

// Titles, descriptions and keywords for /, /about and /investigations are the original site's own.
export const ROUTES = {
  '/': {
    title: 'Private Investigator Southern California | William J. Ferland Investigations',
    description:
      'California licensed private investigator serving Southern California. Criminal defense investigator in Los Angeles, fraud investigation in Orange County, business due diligence and missing person investigations. Former prosecutor private investigator.',
    keywords:
      'private investigator Southern California, California licensed private investigator, criminal defense investigator Los Angeles, fraud investigation Orange County, business due diligence investigator California, missing person investigator Southern California, former prosecutor private investigator',
  },
  '/investigations': {
    crumb: 'Investigations',
    title: 'Investigations | William J. Ferland Investigations · Southern California PI · CA Lic. 190206',
    description:
      'California licensed private investigator serving Southern California: criminal defense investigations, fraud and theft, business due diligence and missing persons. Former federal and state prosecutor.',
  },
  '/who-we-serve': {
    crumb: 'Who We Serve',
    title: 'Who We Serve | William J. Ferland Investigations',
    description:
      'Private investigations for attorneys, corporations and private clients across Southern California by a California licensed private investigator.',
  },
  '/about': {
    crumb: 'About',
    title: 'About William J. Ferland | California Licensed Private Investigator',
    description:
      'William J. Ferland, California licensed private investigator and former federal and state prosecutor, serving Southern California.',
  },
  '/process': {
    crumb: 'Process',
    title: 'Process | William J. Ferland Investigations',
    description:
      'How an investigation works: confidential intake, scope and agreement in writing, then lawful, documented work delivered as a clear written report.',
  },
  '/faq': {
    crumb: 'FAQ',
    title: 'FAQ | William J. Ferland Investigations',
    description:
      'Plain answers about confidentiality, working with attorneys, cost, areas covered and what to send first. California licensed private investigator.',
  },
};

export const NOT_FOUND = { title: ROUTES['/'].title, description: ROUTES['/'].description, noindex: true };

const business = (site) => ({
  '@type': 'ProfessionalService',
  '@id': `${site}/#business`,
  name: NAME,
  url: `${site}/`,
  image: `${site}/images/og.jpg`,
  telephone: PHONE_HREF.replace('tel:', ''),
  email: EMAIL,
  areaServed: 'Southern California',
  identifier: { '@type': 'PropertyValue', name: 'California Private Investigator License No.', value: LICENSE },
  founder: { '@type': 'Person', name: 'William J. Ferland', jobTitle: 'Private Investigator' },
});

function jsonLd(path, site) {
  const graph = [business(site)];
  const page = ROUTES[path];
  if (page.crumb)
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${site}/` },
        { '@type': 'ListItem', position: 2, name: page.crumb, item: site + path },
      ],
    });
  if (path === '/faq')
    graph.push({
      '@type': 'FAQPage',
      mainEntity: FAQS.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    });
  if (path === '/investigations')
    AREAS.forEach((a) =>
      graph.push({ '@type': 'Service', name: a.title, description: a.intro, areaServed: 'Southern California', provider: { '@id': `${site}/#business` }, url: `${site}${path}#${a.id}` }),
    );
  return { '@context': 'https://schema.org', '@graph': graph };
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** Head markup for a prerendered page. `site` may be empty, in which case absolute-URL tags are left out. */
export function renderHead(path, site) {
  const page = ROUTES[path] ?? NOT_FOUND;
  const title = esc(page.title);
  const description = esc(page.description);
  const tags = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    page.keywords && `<meta name="keywords" content="${esc(page.keywords)}" />`,
    `<meta name="robots" content="${page.noindex ? 'noindex' : 'index, follow'}" />`,
  ];
  if (!page.noindex) {
    tags.push(
      '<meta property="og:type" content="website" />',
      `<meta property="og:site_name" content="${NAME}" />`,
      `<meta property="og:title" content="${title}" />`,
      `<meta property="og:description" content="${description}" />`,
      '<meta name="twitter:card" content="summary_large_image" />',
      `<meta name="twitter:title" content="${title}" />`,
      `<meta name="twitter:description" content="${description}" />`,
    );
    if (site)
      tags.push(
        `<link rel="canonical" href="${site}${path}" />`,
        `<meta property="og:url" content="${site}${path}" />`,
        `<meta property="og:image" content="${site}/images/og.jpg" />`,
        `<meta name="twitter:image" content="${site}/images/og.jpg" />`,
        `<script type="application/ld+json">${JSON.stringify(jsonLd(path, site)).replace(/</g, '\\u003c')}</script>`,
      );
  }
  return tags.filter(Boolean).join('\n    ');
}
