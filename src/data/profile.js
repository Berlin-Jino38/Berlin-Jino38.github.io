export const profile = {
  name: 'Berlin Jino',
  role: 'Full Stack Developer',
  experience: '3+ Years of Professional Experience',
  location: 'Kanyakumari, Tamil Nadu, India',
  email: 'berlinjino55@gmail.com',
  phone: { display: '+91 63839 46523', href: 'tel:+916383946523' },
  portrait: {
    src: '/images/berlin-jino-800.webp',
    srcSet: [320, 400, 640, 800, 1091]
      .map((width) => `/images/berlin-jino-${width}.webp ${width}w`)
      .join(', '),
    sizes:
      '(min-width: 1040px) 398px, (min-width: 768px) calc((100vw - 72px) * 5 / 12 - 2px), (min-width: 432px) 398px, calc(100vw - 34px)',
    width: 1091,
    height: 1154,
    alt: 'Berlin Jino — Full Stack Developer',
  },
  resume: { available: true, href: '/documents/Berlin-Jino-Resume.pdf' },
  hero: {
    eyebrow: "HELLO, I'M",
    tagline: 'Building reliable digital solutions with purpose.',
    description:
      "I'm a Full Stack Developer with three years of professional experience building web applications, integrating APIs and developing content management solutions across multiple business domains.",
  },
  about: {
    eyebrow: 'GET TO KNOW ME',
    heading: 'Beyond Writing Code',
    paragraphs: [
      'My experience spans frontend development, backend development, API integration and content management systems across e-commerce, insurance, corporate websites and workforce management platforms.',
      'I enjoy understanding business requirements, making thoughtful technical decisions and developing practical, maintainable software solutions.',
      "I'm passionate about continuous learning and growing as a software engineering professional.",
    ],
  },
  education: {
    degree: 'Bachelor of Engineering',
    specialization: 'Computer Science and Engineering',
    college: "St. Xavier's Catholic College of Engineering",
    graduation: 'Graduated in 2023',
  },
  socialLinks: [
    {
      id: 'github',
      label: 'GitHub',
      href: 'https://github.com/Berlin-Jino38',
      detail: 'github.com/Berlin-Jino38',
      action: 'Explore My GitHub',
      icon: 'github',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/berlin-jino-0089b2246',
      detail: 'linkedin.com/in/berlin-jino-0089b2246',
      action: 'Connect on LinkedIn',
      icon: 'linkedin',
    },
    {
      id: 'email',
      label: 'Email',
      href: 'mailto:berlinjino55@gmail.com',
      detail: 'berlinjino55@gmail.com',
      action: 'Send Me an Email',
      icon: 'mail',
    },
  ],
  contact: {
    eyebrow: 'GET IN TOUCH',
    heading: "Let's Build Something Meaningful.",
    paragraphs: [
      "I'm open to exploring software development opportunities, professional collaborations and meaningful technical challenges.",
      "If you're looking for a developer who values practical solutions, continuous learning and quality software development, I'd be happy to connect.",
    ],
  },
  footer: {
    tagline: 'Building with purpose. Learning continuously.',
    copyright: '© 2026 Berlin Jino — All rights reserved.',
  },
};
