import { icons } from './icons';

export const base = '/tr';

export const serviceGroups = [
  {
    title: 'Film',
    subtitle: 'Sinematik içerik üretimi',
    icon: icons.film,
    items: [
      { name: 'Sinema', desc: 'Uzun metrajlı sinema filmleri ve kısametrajlı eserler', href: `${base}/hizmetlerimiz/film/sinema` },
      { name: 'Dizi', desc: 'Web dizisi ve TV dizisi üretimi', href: `${base}/hizmetlerimiz/film/dizi` },
      { name: 'Belgesel', desc: 'Kültürel ve kurumsal belgesel yapımları', href: `${base}/hizmetlerimiz/film/belgesel` },
      { name: 'Reklam Filmi', desc: 'Marka reklamları ve spot filmleri', href: `${base}/hizmetlerimiz/film/reklam-filmi` },
      { name: 'Tanıtım Filmi', desc: 'Kurumsal tanıtım ve promo içerikler', href: `${base}/hizmetlerimiz/film/tanitim-filmi` },
    ],
  },
  {
    title: 'Menajerlik',
    subtitle: 'Sanatçı ve proje yönetimi',
    icon: icons.management,
    items: [
      { name: 'Menajerlik Hizmetleri', desc: 'Sanatçı yönetimi ve kariyer danışmanlığı', href: `${base}/hizmetlerimiz/menajerlik` },
    ],
  },
  {
    title: 'Cast',
    subtitle: 'Oyuncu ve model seçimi',
    icon: icons.cast,
    items: [
      { name: 'Cast Hizmetleri', desc: 'Projenize uygun oyuncu ve model talentleri', href: `${base}/hizmetlerimiz/cast` },
    ],
  },
  {
    title: 'Organizasyon',
    subtitle: 'Etkinlik ve premiere organizasyonu',
    icon: icons.organization,
    items: [
      { name: 'Organizasyon Hizmetleri', desc: 'Premiere, garaj ve etkinlik organizasyonu', href: `${base}/hizmetlerimiz/organizasyon` },
    ],
  },
];

export const nedenCinerjiCards = [
  {
    label: 'HEDEF',
    title: 'Başarıya Giden Yol',
    desc: 'Hedef belirlemeden geçtiği düşüncesine inanarak, hizmetlerimizin geniş kitlelere ulaşmasını hedefledik.',
  },
  {
    label: 'YOLCULUK',
    title: 'Birlikte Oluşturuyoruz',
    desc: 'Kaliteli ve güvenilir hizmet anlayışımız ile yapımlarınızı birlikte oluşturuyoruz. Uzman kadromuzun deneyimlerinden faydalanarak ilerleyeceğiniz yolun yönünü birlikte belirliyoruz.',
  },
  {
    label: 'ÇALIŞMA',
    title: 'Profesyonel Sonuçlar',
    desc: 'Fuarlar, katalog çekimleri, tanıtımlar ve daha birçok alanda profesyonel çalışmalarımız ile başarılı sonuçlar alıyoruz.',
  },
  {
    label: 'HAYAL / GERÇEK',
    title: 'Hayalleriniz Bizimle',
    desc: 'Hedefimiz, oyunculuk hayali olan adaylarımızın hayallerine ortak olarak daha da büyümektir.',
  },
];