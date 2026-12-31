import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Portfolio projects, at /portfolio-items/<file name>/ */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string().max(160),
      /** Large heading on the project page */
      heading: z.string(),
      /** Client and dates, shown under the heading. Use \n for more than one line. */
      client: z.string().optional(),
      clientItalic: z.boolean().default(true),
      /** Smaller page heading */
      headingSmall: z.boolean().default(false),
      date: z.coerce.date(),
      /** Position in the portfolio grids (1 = first) */
      order: z.number(),
      /** Slugs from src/data/portfolio.ts */
      categories: z.array(z.string()),
      image: image(),
      imageAlt: z.string(),
    }),
});

/** Service pages, at /<file name>/ */
const services = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/services' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(160),
    order: z.number(),
    /** Banner text. Without heroTitle the page has no banner. */
    heroTitle: z.string().optional(),
    heroCaption: z.string().optional(),
    heroButton: z.string().optional(),
    /** true: the banner sits behind the header and stays in place while the page scrolls over it */
    heroFixed: z.boolean().default(false),
  }),
});

export const collections = { projects, services };
