import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/data';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: SITE.url, lastModified: now, changeFrequency: 'monthly', priority: 1 },
    { url: `${SITE.url}/resume/Anshu_Prajapati_AI_Engineer_Resume.pdf`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
  ];
}
