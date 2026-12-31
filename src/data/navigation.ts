export interface NavItem { label: string; href: string; children?: NavItem[] }

export const navigation: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about/', children: [{ label: 'Meet The Experts', href: '/meet-the-experts/' }] },
  {
    label: 'Services',
    href: '/services/',
    children: [
      { label: 'Wells', href: '/wells/' },
      { label: 'Water Resource Management', href: '/water-resource-management/' },
      { label: 'Managed Recharge', href: '/managed-recharge/' },
      { label: 'Groundwater Models', href: '/groundwater-models/' },
      { label: 'Groundwater Quality', href: '/groundwater-quality/' },
      { label: 'Human Health Risk Assessment', href: '/human-health-risk-assessment/' },
      { label: 'Environmental Site Characterization', href: '/environmental-site-characterization/' },
      { label: 'Environmental Modeling', href: '/environmental-modeling/' },
      { label: 'Environmental Consulting', href: '/environmental-consulting/' },
      { label: 'Environmental Statistics', href: '/environmental-statistics/' },
    ],
  },
  {
    label: 'Portfolio',
    href: '/portfolio-items/',
    children: [
      { label: 'Wells', href: '/portfolio_category/wells/' },
      { label: 'Water Resource Management', href: '/portfolio_category/water-resource-manegement/' },
      { label: 'Managed Recharge', href: '/portfolio_category/managed-recharge/' },
      { label: 'Groundwater Models', href: '/portfolio_category/groundwater-models/' },
      { label: 'Groundwater Quality', href: '/portfolio_category/groundwater-quality/' },
    ],
  },
  { label: 'Contact', href: '/contact/' },
];
