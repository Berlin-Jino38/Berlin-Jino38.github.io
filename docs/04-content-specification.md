# 04 — Content specification

> Current confidentiality policy (30 December 2026): professional work uses business-domain titles, generic identifiers and general technical contributions, with no client URLs or external actions. The original restricted PDF remains private; the separately reviewed replacement is approved for unchanged downloads. Earlier link/download policies and results below are historical, superseded evidence. See [the remediation report](21-confidentiality-remediation.md).

Status: approved content baseline, 25 December 2026, amended by the owner's Phase 3 refinements completed 26 December 2026. The development brief supplies authoritative personal facts, project names, destinations and privacy rules. Detailed prose below is transcribed from the authoritative desktop reference except for the explicit name, project and SEO corrections recorded in [15](15-phase-3-refinements.md). Do not rewrite it unnecessarily. Approved D-02 requires complete content on every device; mobile/tablet references guide layout only. See [approved decisions](11-implementation-plan.md#review-decisions).

## Public profile

Post-launch addition: Contact includes the supplied résumé mobile number with +91, stored in `src/data/profile.js` and rendered as a native `tel:` link. The original PDF is preserved privately and withheld publicly; no other PDF content changes portfolio claims.

| Field                       | Approved value                                                                   |
| --------------------------- | -------------------------------------------------------------------------------- |
| Name                        | Berlin Jino                                                                      |
| Professional title and role | Full Stack Developer                                                             |
| Experience indicator        | 3+ Years of Professional Experience                                              |
| Experience as-of date       | 25 December 2026; do not calculate an increasing number from the visitor's clock |
| Location                    | Kanyakumari, Tamil Nadu, India                                                   |
| Employer                    | 4Labs Technologies                                                               |
| Employment                  | December 2023 – Present                                                          |
| Joining date                | December 11, 2023                                                                |
| Degree                      | Bachelor of Engineering                                                          |
| Specialization              | Computer Science and Engineering                                                 |
| College                     | St. Xavier's Catholic College of Engineering                                     |
| Graduation                  | Graduated in 2023                                                                |
| Email                       | berlinjino55@gmail.com                                                           |
| Email destination           | `mailto:berlinjino55@gmail.com`                                                  |
| GitHub                      | `https://github.com/Berlin-Jino38`                                               |
| LinkedIn                    | `https://www.linkedin.com/in/berlin-jino-0089b2246`                              |

Approved D-04: display “Full Stack Developer” only. Do not add a secondary official-designation label in the UI or structured data.

Display “Berlin Jino” consistently, without a trailing decorative dot or a separately styled dot element.

## Navigation and section copy

Primary navigation: Home, About, Experience, Projects, Skills, Contact. Preserve section IDs `home`, `about`, `experience`, `projects`, `independent-project`, `skills`, `contact`, plus page target `top`. Education and location belong within About.

### Hero

- Eyebrow: `HELLO, I'M`
- H1: `Berlin Jino`
- Role: `Full Stack Developer`
- Tagline: `Building reliable digital solutions with purpose.`
- Body: `I'm a Full Stack Developer with three years of professional experience building web applications, integrating APIs and developing content management solutions across multiple business domains.`
- Actions: `Explore My Work` → `#projects`; `Download Resume` → approved local PDF when available.
- Social labels: `GitHub`, `LinkedIn`, `Email`.
- Experience badge: desktop `3+ Years of Professional Experience`; reference compact wording may be used for the same fact after responsive review.

The hero's “three years” and badge's “3+ years” are compatible with the employment dates as of the brief. Do not rewrite the paragraph merely for stylistic consistency.

Portrait alt text: `Berlin Jino — Full Stack Developer`. The approved local WebP conversion replaces the remote reference image; preserve natural aspect ratio and complete appearance, adapting the container accordingly. Format and frame handling are in [05](05-design-system.md).

### About

Eyebrow: `GET TO KNOW ME`. Heading: `Beyond Writing Code`.

1. “My experience spans frontend development, backend development, API integration and content management systems across e-commerce, insurance, corporate websites and workforce management platforms.”
2. “I enjoy understanding business requirements, making thoughtful technical decisions and developing practical, maintainable software solutions.”
3. “I'm passionate about continuous learning and growing as a software engineering professional.”

Education and location use the approved profile fields above. No street address. The designated mobile number is displayed only in Contact.

### Professional experience

Eyebrow: `CAREER JOURNEY`. Heading: `Professional Experience`.

“Contributing to the development, integration and maintenance of web applications across multiple business domains, working with modern frontend frameworks, backend technologies and content management systems.”

Key Responsibilities:

- Developing responsive and user-focused web applications using React.js and Next.js.
- Developing backend functionality using Node.js and Express.js.
- Creating and managing structured content using Strapi and WordPress.
- Integrating applications with REST and GraphQL APIs.
- Implementing authentication and authorization functionality.
- Supporting website hosting, configuration and deployment activities.
- Collaborating with development teams throughout the software development lifecycle.
- Identifying, troubleshooting and resolving application issues.
- Supporting ongoing application maintenance and improvements.

## Professional projects

Eyebrow: `SELECTED WORK`. Heading: `Professional Projects`.

“A selection of projects demonstrating my contributions across frontend development, backend development, enterprise applications, e-commerce and content management systems.”

These are professional contributions, not claims of complete individual project ownership. Use text, suitable icons and technology badges without screenshots or empty image slots.

### Corporate Website

Domain subtitle: INFORMATION TECHNOLOGY. Role: Full Stack Development. No professional project URL or external action.

“Contributed to the development of a corporate website alongside a development team.”

Key Contributions:

- Developed responsive frontend pages and reusable components.
- Configured content management features in Strapi.
- Implemented content management functionality.
- Integrated frontend pages with backend content APIs.
- Supported website maintenance and technical improvements.

Reference tags: Next.js, React.js, Strapi, JavaScript, Headless CMS, API Integration.

### E-commerce Platform

Domain subtitle: RETAIL & E-COMMERCE. Role: Frontend Development. No professional project URL or external action.

“Contributed to the modernization of an existing React-based e-commerce platform.”

Key Contributions:

- Revamped existing user interfaces alongside the development team.
- Reintegrated application data into the redesigned interfaces.
- Integrated GraphQL APIs.
- Supported responsive and consistent user experiences.

Reference tags: React.js, JavaScript, GraphQL, CSS.

### Insurance Platform

Domain subtitle: INSURANCE SERVICES. Role: Frontend & CMS Portal. No professional project URL or external action.

“Contributed to the development of an insurance-related web application using Next.js.”

Key Contributions:

- Developed listing interfaces.
- Developed comparison interfaces.
- Created static website pages.
- Independently developed CMS administration interfaces using Next.js.
- Integrated APIs for content retrieval and submission.

Reference tags: Next.js, React.js, JavaScript, API Integration.

### Workforce Management Platform

Domain subtitle: HUMAN RESOURCES & RECRUITMENT. Role: Frontend & Backend. No professional project URL or external action.

“Contributed to frontend and backend development for a workforce management application.”

Frontend Contributions:

- Developed selected administration portal pages and UI sections.
- Integrated frontend interfaces with backend services.

Backend Contributions:

- Implemented authentication and authorization functionality.
- Developed data listing functionality.
- Contributed to backend application functionality.

Reference tags: Next.js, React.js, Node.js, JavaScript, API Integration.

### Business Website

Domain subtitle: CONSUMER GOODS. Role: WordPress Development. No professional project URL or external action.

“Contributed to the development of a WordPress website using Advanced Custom Fields for structured content management.”

Key Contributions:

- Developed website pages.
- Created and configured Advanced Custom Fields.
- Integrated dynamic content fields into website interfaces.
- Supported flexible content administration.

Reference tags: WordPress, Advanced Custom Fields (ACF), CMS.

### Donation Platform

Domain subtitle: NONPROFIT & CHARITY. Role: WordPress Development. No professional project URL or external action.

“Contributed to the modernization of an existing WordPress website and its payment-related functionality.”

Key Contributions:

- Revamped existing website user interfaces.
- Implemented payment integration improvements.
- Supported improvements to the existing website experience.

Reference tags: WordPress, CMS, Payment Integration.

## Featured independent project

Eyebrow: `INDEPENDENT PROJECT`. Heading: `From Concept to Production`.

Name: **David Welding Works**. Category: Metal Fabrication Business Website. Role: Independent Developer — End-to-End Project Ownership. Badge: Independent Ownership. URL: `https://davidweldingworks.in/`. Action: `Visit Live Website`.

“Independently planned, designed, developed and deployed a professional business website for a metal fabrication company, taking complete ownership of the project lifecycle from initial requirements to production launch.”

Lifecycle: **Planning → UI/UX Design → Development → Testing → Deployment**.

Key Contributions:

- Business requirement analysis and project planning.
- Website architecture and UI/UX design.
- Frontend development using Next.js.
- Responsive website development.
- Search engine optimization.
- Google Analytics integration.
- Google Search Console configuration.
- Domain and hosting configuration.
- Website testing and validation.
- Production deployment.

Technologies and tools: Next.js, GitHub, Google Analytics, Google Search Console, SEO.

Link only to the public site. Do not disclose source-repository information, family/personal relationships, the specific hosting provider or confidential business material. Mentioning analytics as historical project work does not authorize analytics tracking on this portfolio.

## Technical skills

Eyebrow: `MY TOOLKIT`. Heading: `Technical Skills`.

“Technologies and tools I use to develop, integrate, deploy and maintain modern web applications.”

| Category                        | Approved items                                                        |
| ------------------------------- | --------------------------------------------------------------------- |
| Frontend Development            | HTML5, CSS3, JavaScript, React.js, Next.js                            |
| Backend Development             | Node.js, Express.js, Authentication and Authorization                 |
| Database                        | MongoDB                                                               |
| API Development and Integration | REST APIs, GraphQL, API Integration                                   |
| Content Management Systems      | Strapi, WordPress, Advanced Custom Fields (ACF), Headless CMS         |
| Hosting and Deployment          | Hostinger, Cloudflare Pages, Domain Configuration, Website Deployment |
| SEO and Analytics               | Search Engine Optimization, Google Analytics, Google Search Console   |
| Development Tools               | Git, GitHub, Visual Studio Code                                       |

Do not add TypeScript, Tailwind CSS or AI technologies as professional skills. Tailwind is a permitted implementation tool only. No percentage proficiency bars or invented skill ratings. All approved items and eight categories remain available on small screens; layout adapts without removing content.

## Contact and footer

Eyebrow: `GET IN TOUCH`. Heading: `Let's Build Something Meaningful.`

“I'm open to exploring software development opportunities, professional collaborations and meaningful technical challenges.”

“If you're looking for a developer who values practical solutions, continuous learning and quality software development, I'd be happy to connect.”

Contact cards: `EMAIL` / `Send Me an Email`; `LINKEDIN` / `Connect on LinkedIn`; `GITHUB` / `Explore My GitHub`. Replace all bracketed reference placeholders with approved public contact values. Show location and résumé action as in the desktop reference once the PDF is approved. No contact form.

Footer: `Berlin Jino` without decorative punctuation; `Building with purpose. Learning continuously.`; navigation; professional social links; `© 2026 Berlin Jino — All rights reserved.`; `Back to Top` → `#top`. Use a build-time year if maintaining copyright automatically; avoid hydration-dependent date differences.

## Résumé and content review

The original restricted PDF remains unchanged in private recovery storage outside the repository. The user supplied and approved a replacement on 30 December 2026. Its text, metadata, annotations, links and attachments were reviewed; no restricted project identifiers or client URLs were found, and the permitted employer appears only in employment history. Copy the replacement unchanged to `public/documents/Berlin-Jino-Resume.pdf` and enable all three download actions, including without JavaScript. The CI gate and regression tests require its reviewed SHA-256 and exact bytes. Contact information and all other portfolio claims remain unchanged.
