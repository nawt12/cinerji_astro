// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.cinerjiyapim.com.tr',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
  output: 'static',
  compressHTML: true,
  i18n: {
    defaultLocale: 'tr',
    locales: ['tr', 'en'],
    routing: {
      prefixDefaultLocale: false,
      redirectToDefaultLocale: false,
    },
  },
  redirects: {
    // Eski site URL'leri → Yeni site URL'leri (301 kalıcı yönlendirme)
    '/hakkimizda.html': '/tr/hakkimizda',
    '/hizmetler.html': '/tr/hizmetler',
    '/iletisim.html': '/tr/iletisim',
    '/blog.html': '/tr/blog',
    '/en/about.html': '/en/about',
    '/en/services.html': '/en/services',
    '/en/contact.html': '/en/contact',
    // Eski /sinema URL'si -> Yeni /tr/hizmetlerimiz/film/sinema
    '/sinema': '/tr/hizmetlerimiz/film/sinema',
    // Eski /dizi URL'si -> Yeni /tr/hizmetlerimiz/film/dizi
    '/dizi': '/tr/hizmetlerimiz/film/dizi',
    // Eski /en/series URL'si -> Yeni /en/services/film/series
    '/en/series': '/en/services/film/series',
    // Eski /belgesel URL'si -> Yeni /tr/hizmetlerimiz/film/belgesel
    '/belgesel': '/tr/hizmetlerimiz/film/belgesel',
    // Eski /reklam-filmi URL'si -> Yeni /tr/hizmetlerimiz/film/reklam-filmi
    '/reklam-filmi': '/tr/hizmetlerimiz/film/reklam-filmi',
    // Eski /en/commercial URL'si -> Yeni /en/services/film/commercial
    '/en/commercial': '/en/services/film/commercial',
    // Eski /tanitim-filmi URL'si -> Yeni /tr/hizmetlerimiz/film/tanitim-filmi
    '/tanitim-filmi': '/tr/hizmetlerimiz/film/tanitim-filmi',
    // Eski /en/promotional-film/ URL'si -> Yeni /en/services/film/promo
    '/en/promotional-film/': '/en/services/film/promo',
    // Eski /menajerlik URL'si -> Yeni /tr/hizmetlerimiz/menajerlik
    '/menajerlik': '/tr/hizmetlerimiz/menajerlik',
    // Eski /en/management URL'si -> Yeni /en/services/management
    '/en/management': '/en/services/management',
    // Eski /cast URL'si -> Yeni /tr/hizmetlerimiz/cast
    '/cast': '/tr/hizmetlerimiz/cast',
    // Eski /en/casting URL'si -> Yeni /en/services/cast
    '/en/casting': '/en/services/cast',
    // Eski /organizasyon URL'si -> Yeni /tr/hizmetlerimiz/organizasyon
    '/organizasyon': '/tr/hizmetlerimiz/organizasyon',
    // Eski /en/organization URL'si -> Yeni /en/services/organization
    '/en/organization': '/en/services/organization',
  },
  build: {
    format: 'directory',
    assets: '_astro',
    serverEntry: 'entry.mjs',
  },
  server: {
    open: false,
    host: false,
    port: 4321,
    allowedHosts: [],
  },
});