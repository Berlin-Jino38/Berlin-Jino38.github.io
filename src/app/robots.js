import { createRobots } from '../lib/seo';

export const dynamic = 'force-static';

export default function robots() {
  // Production sitemap reference is intentionally absent until the real sitemap is configured.
  return createRobots();
}
