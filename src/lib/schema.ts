import { SITE } from '../data/site';

const businessId = `${SITE.url}/#business`;

/** The company, on every page. */
export const businessSchema = {
  '@type': 'ProfessionalService',
  '@id': businessId,
  name: SITE.name,
  legalName: SITE.legalName,
  description: 'Hydrogeological consulting company serving cities, water districts, industry, developers, engineering firms, legal firms and agricultural interests.',
  url: `${SITE.url}/`,
  telephone: '+1-714-779-3875',
  image: `${SITE.url}/og-image.jpg`,
  logo: `${SITE.url}/favicon.png`,
  address: { '@type': 'PostalAddress', streetAddress: SITE.address.street, addressLocality: SITE.address.city, addressRegion: SITE.address.region, postalCode: SITE.address.zip, addressCountry: 'US' },
  geo: { '@type': 'GeoCoordinates', latitude: SITE.geo.lat, longitude: SITE.geo.lng },
  areaServed: { '@type': 'State', name: 'California' },
  founder: { '@type': 'Person', name: 'Thomas Harder' },
};
export const websiteSchema = { '@type': 'WebSite', '@id': `${SITE.url}/#website`, url: `${SITE.url}/`, name: `${SITE.name} | ${SITE.tagline}`, publisher: { '@id': businessId } };

export const serviceSchema = (name: string, description: string, path: string) => ({
  '@type': 'Service', name, description, url: SITE.url + path, provider: { '@id': businessId }, areaServed: { '@type': 'State', name: 'California' },
});
export const breadcrumbSchema = (items: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: SITE.url + it.path })),
});
