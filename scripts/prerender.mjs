import { createServer } from 'vite';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';

const siteUrl = (process.env.SITE_URL || 'https://kevinholdingsreact-6a1h.vercel.app').replace(/\/+$/, '');
const isPreview = Boolean(process.env.VERCEL_ENV && process.env.VERCEL_ENV !== 'production');
const verification = process.env.GOOGLE_SITE_VERIFICATION || '';
const description = 'Kevin Holdings supplies fuel station spare parts and fuel dispenser equipment in Sri Lanka, with islandwide delivery, repair, consultancy and fuel station development services.';
const title = 'Kevin Holdings | Fuel Station Equipment & Spare Parts Sri Lanka';

const vite = await createServer({ configFile: false, server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
try {
  const { App } = await vite.ssrLoadModule('/src/main.jsx');
  const htmlPath = resolve('dist/index.html');
  let html = await readFile(htmlPath, 'utf8');
  const markup = renderToString(React.createElement(App));
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${siteUrl}/#organization`,
        name: 'Kevin Holdings',
        url: `${siteUrl}/`,
        logo: `${siteUrl}/assets/logo.png`,
        telephone: '+94710643706',
        address: {
          '@type': 'PostalAddress',
          streetAddress: '160/C/1, Pamunuwa',
          addressLocality: 'Minuwangoda',
          addressCountry: 'LK'
        },
        areaServed: { '@type': 'Country', name: 'Sri Lanka' },
        contactPoint: [{ '@type': 'ContactPoint', telephone: '+94784439326', contactType: 'sales', availableLanguage: ['en', 'si', 'ta'] }]
      },
      { '@type': 'WebSite', '@id': `${siteUrl}/#website`, name: 'Kevin Holdings', url: `${siteUrl}/`, publisher: { '@id': `${siteUrl}/#organization` } },
      ...[
        ['3/4-inch Fuel Hose', '16000', 'Fuel dispenser delivery hose with fittings.'],
        ['3/4-inch Fuel Nozzle', '8500', 'Automatic fuel delivery nozzle.'],
        ['3/4-inch Swivel Joint', '3500', 'Full-circle swivel joint for dispensing equipment.']
      ].map(([name, price, productDescription]) => ({
        '@type': 'Product', name, description: productDescription,
        image: `${siteUrl}/assets/products.webp`, brand: { '@type': 'Brand', name: 'Kevin Holdings' },
        itemCondition: 'https://schema.org/NewCondition',
        offers: { '@type': 'Offer', priceCurrency: 'LKR', price, url: `${siteUrl}/#products` }
      })),
      ...[
        'Fuel station consultancy and feasibility', 'Fuel station planning and layout',
        'Fuel station construction and project coordination', 'Fuel equipment supply and sourcing',
        'Fuel dispenser installation and setup support', 'Fuel dispenser repair and ongoing support'
      ].map(name => ({ '@type': 'Service', name, provider: { '@id': `${siteUrl}/#organization` }, areaServed: { '@type': 'Country', name: 'Sri Lanka' } }))
    ]
  };
  const metadata = `
    <link rel="canonical" href="${siteUrl}/" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Kevin Holdings" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:url" content="${siteUrl}/" />
    <meta property="og:image" content="${siteUrl}/assets/kevin-holdings-social.jpg" />
    <meta property="og:image:type" content="image/jpeg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="Fuel station equipment and solutions by Kevin Holdings in Sri Lanka" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:image" content="${siteUrl}/assets/kevin-holdings-social.jpg" />
    ${verification ? `<meta name="google-site-verification" content="${verification.replaceAll('&', '&amp;').replaceAll('"', '&quot;')}" />` : ''}
    <script type="application/ld+json">${JSON.stringify(structuredData).replaceAll('<', '\\u003c')}</script>`;
  html = html.replace(/<meta name="google-site-verification"[^>]*\/>\s*/, '')
    .replace('<title>Kevin Holdings | Fuel Station Equipment &amp; Spare Parts Sri Lanka</title>', `<title>${title}</title>`)
    .replace('</head>', `${metadata}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${markup}</div>`)
    .replace('<meta name="robots" content="index,follow,max-image-preview:large" />', `<meta name="robots" content="${isPreview ? 'noindex,nofollow' : 'index,follow,max-image-preview:large'}" />`);
  await writeFile(htmlPath, html);

  const publicDir = resolve('dist');
  await mkdir(publicDir, { recursive: true });
  await writeFile(resolve(publicDir, 'robots.txt'), isPreview
    ? 'User-agent: *\nDisallow: /\n'
    : `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`);
  await writeFile(resolve(publicDir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${siteUrl}/</loc></url></urlset>\n`);
} finally {
  await vite.close();
}
