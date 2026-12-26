// Latest owner corrections override earlier URL/category records.
// NearShop's action remains removed regardless of future availability.
// Other availability observations are point-in-time; recheck before release.
export const projectsSection = {
  eyebrow: 'SELECTED WORK',
  heading: 'Professional Projects',
  description:
    'A selection of projects demonstrating my contributions across frontend development, backend development, enterprise applications, e-commerce and content management systems.',
};

export const professionalProjects = [
  {
    id: '4labs',
    name: '4Labs Technologies',
    category: 'Corporate Website',
    role: 'Full Stack Development',
    icon: 'corporate',
    description:
      'Developed a corporate website from the ground up alongside a development team, using Next.js for the frontend and Strapi as the backend content management system.',
    contributionGroups: [
      {
        title: 'Key Contributions',
        items: [
          'Developed responsive frontend pages and reusable components.',
          'Created and configured Strapi collection types and single types.',
          'Implemented dynamic and static content management functionality.',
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
    website: {
      url: 'https://4labsinc.com/',
      showAction: true,
      checkedAt: '2026-12-25',
      status: 200,
    },
  },
  {
    id: 'nearshop',
    name: 'NearShop',
    category: 'E-commerce Platform',
    role: 'Frontend Development',
    icon: 'store',
    description:
      'Contributed to the modernization of an existing React-based e-commerce platform consisting of customer, seller and administrator portals.',
    contributionGroups: [
      {
        title: 'Key Contributions',
        items: [
          'Revamped existing user interfaces across all three portals alongside the development team.',
          'Reintegrated application data into the redesigned interfaces.',
          'Integrated GraphQL APIs.',
          'Supported responsive and consistent user experiences across different user roles.',
        ],
      },
    ],
    technologies: ['React.js', 'JavaScript', 'GraphQL', 'CSS'],
    website: {
      url: 'https://nearshopz.com/',
      showAction: false,
      visibility: 'removed-by-owner',
      checkedAt: '2026-12-25',
      status: 502,
    },
  },
  {
    id: 'orange-insurance',
    name: 'Orange Insurance',
    category: 'Insurance Platform',
    role: 'Frontend & CMS Portal',
    icon: 'shield',
    description:
      'Contributed to the development of an insurance-related web application using Next.js.',
    contributionGroups: [
      {
        title: 'Key Contributions',
        items: [
          'Developed insurance policy listing pages.',
          'Developed policy comparison interfaces.',
          'Created static website pages.',
          'Independently developed the complete CMS administration portal using Next.js.',
          'Implemented data retrieval, submission and API integrations throughout the CMS portal.',
        ],
      },
    ],
    technologies: ['Next.js', 'React.js', 'JavaScript', 'API Integration'],
    website: {
      url: 'https://orangecareplus.com/',
      showAction: true,
      checkedAt: '2026-12-25',
      status: 200,
    },
  },
  {
    id: 'manpower',
    name: 'Manpower',
    category: 'Workforce Management Platform',
    role: 'Frontend & Backend',
    icon: 'users',
    description:
      'Contributed to the development of a workforce management application, including administration interfaces and backend business functionality.',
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
          'Developed worker listing functionality.',
          'Contributed to the worker job-application workflow.',
        ],
      },
    ],
    technologies: ['Next.js', 'React.js', 'Node.js', 'JavaScript', 'API Integration'],
    website: null,
  },
  {
    id: 'avina-naturale',
    name: 'Avina Naturale',
    category: 'Business Website',
    role: 'WordPress Development',
    icon: 'article',
    description:
      'Contributed to the development of a WordPress website using Advanced Custom Fields for structured content management.',
    contributionGroups: [
      {
        title: 'Key Contributions',
        items: [
          'Developed approximately four to five website pages.',
          'Created and configured Advanced Custom Fields.',
          'Integrated dynamic content fields into website interfaces.',
          'Supported flexible content administration.',
        ],
      },
    ],
    technologies: ['WordPress', 'Advanced Custom Fields (ACF)', 'CMS'],
    website: {
      url: 'https://avinanaturale.com/',
      showAction: true,
      checkedAt: '2026-12-25',
      status: 200,
    },
  },
  {
    id: 'focp-zakat',
    name: 'FOCP Zakat',
    category: 'Donation Website',
    role: 'WordPress Development',
    icon: 'globe',
    description:
      'Contributed to the modernization of an existing WordPress website and its payment-related functionality.',
    contributionGroups: [
      {
        title: 'Key Contributions',
        items: [
          'Revamped existing website user interfaces.',
          'Implemented auto-pay functionality.',
          'Supported improvements to the existing website experience.',
        ],
      },
    ],
    technologies: ['WordPress', 'CMS', 'Payment Integration'],
    website: {
      url: 'https://focp.ae/zakat/',
      showAction: true,
      checkedAt: '2026-12-25',
      status: 200,
    },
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
