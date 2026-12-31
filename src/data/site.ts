/** Business details and settings used across the site. */
export const SITE = {
  name: 'Thomas Harder & Co.',
  legalName: 'Thomas Harder & Company, Inc.',
  tagline: 'Groundwater Consulting',
  url: 'https://thomashardercompany.com',
  phone: '(714) 779-3875',
  phoneHref: 'tel:+17147793875',
  address: { street: '1260 N. Hancock St., Suite 109', city: 'Anaheim', state: 'California', region: 'CA', zip: '92807' },
  geo: { lat: 33.861063, lng: -117.815089 },
} as const;

/** lightGallery runs without a commercial key (decision for all sites); leave empty. */
export const LIGHTGALLERY_LICENSE_KEY = '';
/** Cloudflare Turnstile site key (public). The Worker checks it together with TURNSTILE_HOSTNAMES in wrangler.jsonc. */
export const TURNSTILE_SITEKEY = '0x4AAAAAAHLICqsQwdJYxs6r';
