import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['zh', 'en'],
  defaultLocale: 'en',
  localeDetection: false,
  localePrefix: {
    mode: 'as-needed',
  },
  pathnames: {
    '/': '/',
    '/myvatn-travel-map': '/myvatn-travel-map',
    '/nearby': '/nearby',
    '/nearby/[slug]': '/nearby/[slug]',
    '/parking': '/parking',
    '/namafjall-hike': '/namafjall-hike',
    '/privacy-policy': '/privacy-policy',
    '/terms-of-service': '/terms-of-service',
    '/cookie-settings': '/cookie-settings',
  },
});

export type Locale = (typeof routing.locales)[number];
