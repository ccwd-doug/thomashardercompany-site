/** Text of every page, for the search on /search/. Built with the site; there is no search server. */
import type { APIRoute } from 'astro';
import { getImage } from 'astro:assets';
import { getCollection } from 'astro:content';
import { getProjects, projectUrl } from '../lib/projects';
import { categoryName } from '../data/portfolio';
import { experts } from '../data/experts';

/** Markdown/MDX → plain text */
const plain = (mdx = '') =>
  mdx.replace(/^import .*$/gm, '').replace(/<Gallery[\s\S]*?\/>/g, '').replace(/<[^>]+>/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\\([*_<>{}\\])/g, '$1').replace(/\\\n/g, ' ').replace(/^\s*(?:#+|-|\d+\.)\s+/gm, '').replace(/\*+/g, '').replace(/\s+/g, ' ').trim();

export const GET: APIRoute = async () => {
  const projects = await Promise.all((await getProjects()).map(async (p) => ({
    title: p.data.title,
    url: projectUrl(p),
    image: (await getImage({ src: p.data.image, width: 400, height: 400, fit: 'cover' })).src,
    date: p.data.date.toLocaleDateString('en-US', { dateStyle: 'long', timeZone: 'UTC' }),
    categories: p.data.categories.map((c) => ({ name: categoryName(c), url: `/portfolio_category/${c}/` })),
    text: [p.data.heading, p.data.client, plain(p.body)].filter(Boolean).join(' '),
  })));
  const services = (await getCollection('services')).sort((a, b) => a.data.order - b.data.order)
    .map((s) => ({ title: s.data.title, url: `/${s.id}/`, text: [s.data.heroCaption, plain(s.body)].filter(Boolean).join(' ') }));
  const pages = [
    { title: 'About', url: '/about/', text: 'Our mission is to provide clients with sound hydrogeologic analysis and technical expertise for developing effective and sustainable water resource solutions. Company Profile. Thomas Harder & Co. is a full-service hydrogeological consulting company providing professional consulting services to cities, water districts, industry, developers, engineering firms, legal firms and agricultural interests.' },
    { title: 'Meet The Experts', url: '/meet-the-experts/', text: `Thomas Harder. Jim Van de Water. ${experts.map((e) => `${e.name}, ${e.title}. ${e.bio.join(' ')}`).join(' ')}` },
    { title: 'Services', url: '/services/', text: services.map((s) => s.title).join(', ') },
    { title: 'Contact', url: '/contact/', text: '1260 N. Hancock St., Suite 109, Anaheim, California 92807. (714) 779-3875. Contact us for more information.' },
  ];
  return new Response(JSON.stringify([...projects, ...services, ...pages]), { headers: { 'Content-Type': 'application/json' } });
};
