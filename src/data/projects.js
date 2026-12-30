// Professional work is described by business domain without client identifiers or URLs.
export const projectsSection = {
  eyebrow: 'SELECTED WORK',
  heading: 'Professional Projects',
  description:
    'A selection of projects demonstrating my contributions across frontend development, backend development, enterprise applications, e-commerce and content management systems.',
};

export const professionalProjects = [
  {
    id: 'corporate-website',
    name: 'Corporate Website',
    category: 'INFORMATION TECHNOLOGY',
    role: 'Full Stack Development',
    icon: 'corporate',
    description:
      'Contributed to the development of a corporate website alongside a development team.',
    contributionGroups: [
      {
        title: 'Key Contributions',
        items: [
          'Developed responsive frontend pages and reusable components.',
          'Configured content management features in Strapi.',
          'Implemented content management functionality.',
          'Integrated frontend pages with backend content APIs.',
          'Supported website maintenance and technical improvements.',
        ],
      },
    ],
    technologies: [
      'Next.js',
      'React.js',
      'Strapi',
      'JavaScript',
      'Headless CMS',
      'API Integration',
    ],
  },
  {
    id: 'e-commerce-platform',
    name: 'E-commerce Platform',
    category: 'RETAIL & E-COMMERCE',
    role: 'Frontend Development',
    icon: 'store',
    description: 'Contributed to the modernization of an existing React-based e-commerce platform.',
    contributionGroups: [
      {
        title: 'Key Contributions',
        items: [
          'Revamped existing user interfaces alongside the development team.',
          'Reintegrated application data into the redesigned interfaces.',
          'Integrated GraphQL APIs.',
          'Supported responsive and consistent user experiences.',
        ],
      },
    ],
    technologies: ['React.js', 'JavaScript', 'GraphQL', 'CSS'],
  },
  {
    id: 'insurance-platform',
    name: 'Insurance Platform',
    category: 'INSURANCE SERVICES',
    role: 'Frontend & CMS Portal',
    icon: 'shield',
    description:
      'Contributed to the development of an insurance-related web application using Next.js.',
    contributionGroups: [
      {
        title: 'Key Contributions',
        items: [
          'Developed listing interfaces.',
          'Developed comparison interfaces.',
          'Created static website pages.',
          'Independently developed CMS administration interfaces using Next.js.',
          'Integrated APIs for content retrieval and submission.',
        ],
      },
    ],
    technologies: ['Next.js', 'React.js', 'JavaScript', 'API Integration'],
  },
  {
    id: 'workforce-management-platform',
    name: 'Workforce Management Platform',
    category: 'HUMAN RESOURCES & RECRUITMENT',
    role: 'Frontend & Backend',
    icon: 'users',
    description:
      'Contributed to frontend and backend development for a workforce management application.',
    contributionGroups: [
      {
        title: 'Frontend Contributions',
        items: [
          'Developed selected administration portal pages and UI sections.',
          'Integrated frontend interfaces with backend services.',
        ],
      },
      {
        title: 'Backend Contributions',
        items: [
          'Implemented authentication and authorization functionality.',
          'Developed data listing functionality.',
          'Contributed to backend application functionality.',
        ],
      },
    ],
    technologies: ['Next.js', 'React.js', 'Node.js', 'JavaScript', 'API Integration'],
  },
  {
    id: 'business-website',
    name: 'Business Website',
    category: 'CONSUMER GOODS',
    role: 'WordPress Development',
    icon: 'article',
    description:
      'Contributed to the development of a WordPress website using Advanced Custom Fields for structured content management.',
    contributionGroups: [
      {
        title: 'Key Contributions',
        items: [
          'Developed website pages.',
          'Created and configured Advanced Custom Fields.',
          'Integrated dynamic content fields into website interfaces.',
          'Supported flexible content administration.',
        ],
      },
    ],
    technologies: ['WordPress', 'Advanced Custom Fields (ACF)', 'CMS'],
  },
  {
    id: 'donation-platform',
    name: 'Donation Platform',
    category: 'NONPROFIT & CHARITY',
    role: 'WordPress Development',
    icon: 'globe',
    description:
      'Contributed to the modernization of an existing WordPress website and its payment-related functionality.',
    contributionGroups: [
      {
        title: 'Key Contributions',
        items: [
          'Revamped existing website user interfaces.',
          'Implemented payment integration improvements.',
          'Supported improvements to the existing website experience.',
        ],
      },
    ],
    technologies: ['WordPress', 'CMS', 'Payment Integration'],
  },
];

export const independentProject = {
  id: 'david-welding-works',
  eyebrow: 'INDEPENDENT PROJECT',
  heading: 'From Concept to Production',
  name: 'David Welding Works',
  category: 'Metal Fabrication Business Website',
  role: 'Independent Developer — End-to-End Project Ownership',
  badge: 'Independent Ownership',
  url: 'https://davidweldingworks.in/',
  description:
    'Independently planned, designed, developed and deployed a professional business website for a metal fabrication company, taking complete ownership of the project lifecycle from initial requirements to production launch.',
  lifecycle: [
    { label: 'Planning', icon: 'plan' },
    { label: 'UI/UX Design', icon: 'design' },
    { label: 'Development', icon: 'code' },
    { label: 'Testing', icon: 'test' },
    { label: 'Deployment', icon: 'rocket' },
  ],
  contributions: [
    'Business requirement analysis and project planning.',
    'Website architecture and UI/UX design.',
    'Frontend development using Next.js.',
    'Responsive website development.',
    'Search engine optimization.',
    'Google Analytics integration.',
    'Google Search Console configuration.',
    'Domain and hosting configuration.',
    'Website testing and validation.',
    'Production deployment.',
  ],
  technologies: ['Next.js', 'GitHub', 'Google Analytics', 'Google Search Console', 'SEO'],
};
