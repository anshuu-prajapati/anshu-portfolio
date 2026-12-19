import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/data';

export const dynamic = 'force-static';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE.name} – AI Engineer`,
    short_name: 'Anshu',
    description: SITE.description,
    start_url: basePath ? `${basePath}/` : '/',
    scope: basePath ? `${basePath}/` : '/',
    display: 'standalone',
    background_color: '#EEF0F5',
    theme_color: '#3046FF',
    icons: [
      { src: `${basePath}/icon.svg`, sizes: 'any', type: 'image/svg+xml' },
      { src: `${basePath}/apple-icon`, sizes: '180x180', type: 'image/png' },
    ],
  };
}
