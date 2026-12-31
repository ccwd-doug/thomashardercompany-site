import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;

/** All projects in grid order, or those of one category. */
export async function getProjects(category?: string): Promise<Project[]> {
  const all = await getCollection('projects', ({ data }) => !category || data.categories.includes(category));
  return all.sort((a, b) => a.data.order - b.data.order);
}
export const projectUrl = (p: Project) => `/portfolio-items/${p.id}/`;
