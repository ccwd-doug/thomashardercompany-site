# thomashardercompany.com

Website of Thomas Harder & Co. (groundwater consulting, Anaheim, CA). Built with Astro, hosted on Cloudflare Workers.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Local site with live reload. Forms only pretend to send. |
| `npm run build` | Builds the site into `dist/` |
| `npm run preview:worker` | Builds and runs the site with the real form handler and redirects |
| `npm run db:migrate` / `db:migrate:local` | Creates the leads table (live / local) |
| `npm run leads` | Shows the latest form submissions |

## Where things are

| To change | Edit |
| --- | --- |
| A portfolio project | `src/content/projects/<name>.mdx` (address `/portfolio-items/<name>/`; `order` sets its place in the grids) |
| A service page | `src/content/services/<name>.mdx` |
| The team | `src/data/experts.ts`, photos in `src/assets/images/experts/` |
| Portfolio categories and their banners | `src/data/portfolio.ts` |
| Partner logos | `src/data/partners.ts`, files in `src/assets/images/partners/` |
| Menu | `src/data/navigation.ts` |
| Phone, address | `src/data/site.ts` |
| Colors, fonts, sizes | `:root` in `src/styles/global.css` |
| Resumes | `public/downloads/` |
| Redirects | pages: `redirects` in `astro.config.mjs`; everything else: `public/_redirects` |

## Contact form

`src/data/forms.ts` holds the fields. `worker/index.js` checks each submission, saves it to the D1 database
`thomashardercompany-leads` and emails it through Brevo. Secrets: `BREVO_API_KEY`, `FORM_RECIPIENTS`, and
`TURNSTILE_SECRET` from go-live.
