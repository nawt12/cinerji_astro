import { icons } from './icons';

export const base = '/en';

export const serviceGroups = [
  {
    title: 'Film',
    subtitle: 'Cinematic content production',
    icon: icons.film,
    items: [
      { name: 'Cinema', desc: 'Feature films and short films', href: `${base}/services/film/cinema` },
      { name: 'Series', desc: 'Web series and TV series production', href: `${base}/services/film/series` },
      { name: 'Documentary', desc: 'Cultural and corporate documentaries', href: `${base}/services/film/documentary` },
      { name: 'Commercial Film', desc: 'Brand commercials and spots', href: `${base}/services/film/commercial` },
      { name: 'Promotional Film', desc: 'Corporate promo content', href: `${base}/services/film/promo` },
    ],
  },
  {
    title: 'Management',
    subtitle: 'Artist and project management',
    icon: icons.management,
    items: [
      { name: 'Management Services', desc: 'Artist management and career consulting', href: `${base}/services/management` },
    ],
  },
  {
    title: 'Cast',
    subtitle: 'Talent and model selection',
    icon: icons.cast,
    items: [
      { name: 'Cast Services', desc: 'Talent and models for your project', href: `${base}/services/cast` },
    ],
  },
  {
    title: 'Organization',
    subtitle: 'Event and premiere organization',
    icon: icons.organization,
    items: [
      { name: 'Organization Services', desc: 'Premiere, launch and event organization', href: `${base}/services/organization` },
    ],
  },
];

export const whyCinerjiCards = [
  {
    label: 'TARGET',
    title: 'The Path to Success',
    desc: 'Believing that the road to success passes through goal setting, we aimed for our services to reach wide audiences.',
  },
  {
    label: 'JOURNEY',
    title: 'Creating Together',
    desc: 'With our quality and reliable service approach, we create your productions together. Benefiting from our expert team\'s experience, we determine the direction of your path together.',
  },
  {
    label: 'WORK',
    title: 'Professional Results',
    desc: 'We achieve successful results with our professional work in fairs, catalog shoots, promotions and many other areas.',
  },
  {
    label: 'IMAGINE / REALITY',
    title: 'Your Dreams, Our Mission',
    desc: 'Our goal is to become a partner in the dreams of our candidates who dream of acting.',
  },
];