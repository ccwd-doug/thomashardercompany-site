/**
 * Portfolio categories, at /portfolio_category/<slug>/. The slug "water-resource-manegement" is misspelled on
 * purpose: it is the address Google already knows. Banners match the original category pages.
 */
export interface Category {
  slug: string;
  name: string;
  description: string;
  hero?: { title: string; caption?: string; button?: string };
  intro?: string;
}

export const categories: Category[] = [
  { slug: 'groundwater-models', name: 'Groundwater Models', description: 'Groundwater flow and transport modeling projects by Thomas Harder & Co. for water districts and agencies across Southern California.', hero: { title: 'Groundwater Models', button: 'Contact US' } },
  { slug: 'groundwater-quality', name: 'Groundwater Quality', description: 'Groundwater quality projects by Thomas Harder & Co., including packer testing, arsenic analysis and water quality evaluations.', hero: { title: 'Groundwater Quality', button: 'Contact US' } },
  { slug: 'managed-recharge', name: 'Managed Recharge', description: 'Managed recharge and groundwater banking projects by Thomas Harder & Co., from recharge basin monitoring to model analysis.', hero: { title: 'Managed Recharge', button: 'Contact US' } },
  {
    slug: 'water-resource-manegement',
    name: 'Water Resource Management',
    description: 'Water resource management projects by Thomas Harder & Co., including safe yield, SGMA support and basin management.',
    hero: {
      title: 'Water Resource Management',
      caption: 'For three decades, Thomas Harder has been providing technical direction for municipalities and private interests to develop sustainable groundwater resources for the economy and well-being of the residents of California.',
    },
  },
  {
    slug: 'wells',
    name: 'Wells',
    description: 'Municipal water well projects by Thomas Harder & Co.: siting, design, construction management, rehabilitation and testing.',
    hero: {
      title: 'Wells',
      caption: 'Thomas Harder is a recognized expert in municipal well design and construction. He has developed and implemented effective designs and managed the construction for more than 100 successful large-diameter, high-capacity municipal water wells in California and Mexico.',
      button: 'Contact US',
    },
    intro: 'Portfolio',
  },
  { slug: 'highlight', name: 'Highlight', description: 'Highlighted groundwater projects by Thomas Harder & Co.: the Tule Subbasin, the Beaumont Basin and the Kern Water Bank.' },
];

export const categoryName = (slug: string) => categories.find((c) => c.slug === slug)?.name ?? slug;
