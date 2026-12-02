# Cinerji Yapım — Astro (JamStack)

Modern, hızlı ve SEO dostu bir ajans sitesi. Mevcut bağlantıları bozmadan modern görünüme kavuşturulmuştur.

## Özellikler

- **Astro 4** + **JamStack** mimarisi (statik SSG)
- **Tailwind CSS** stil sistemi
- **Çoklu dil desteği**: TR, EN, RU, AR, FA
- **301 yönlendirmeleri** (`astro.config.mjs` içinde)
- **İçerik Koleksiyonları** (`src/content/config.ts`)
- **Responsive ve modern tasarım**
- **SEO uyumlu** (canonical, sitemap, meta etiketleri)

## Klasör Yapısı

```
cinerjiyapim/
├── astro.config.mjs          # Yapılandırma, yönlendirmeler, i18n
├── package.json              # Bağımlılıklar
├── tailwind.config.cjs       # Tailwind tema
├── postcss.config.cjs        # PostCSS eklentileri
├── src/
│   ├── content/
│   │   ├── config.ts         # İçerik koleksiyon şemaları
│   │   ├── about/            # Hakkımızda (md)
│   │   ├── services/         # Hizmetler (md)
│   │   ├── portfolio/        # Portföy (md)
│   │   └── blog/             # Blog/haberler (md)
│   ├── components/           # Astro bileşenleri
│   ├── layouts/              # Sayfa düzenleri
│   ├── pages/                # Rotalar
│   │   ├── index.astro       # Anasayfa (TR)
│   │   ├── en/index.astro    # Anasayfa (EN)
│   │   ├── tr/               # Türkçe sayfalar
│   │   └── [...slug].astro   # Dinamik içerik
│   └── styles/
│       └── global.css        # Tailwind + özel stiller
└── public/                   # Statik varlıklar (görseller, favicon)
```

## Kurulum

```powershell
# Proje klasörüne gir
cd c:\dejam\cinerjiyapim

# Bağımlılıkları yükle
npm install

# Geliştirme sunucusu başlat
npm run dev

# Prodüksiyon build al
npm run build

# Build önizlemesi
npm run preview
```

## Mevcut Bağlantıları Koruma (301 Yönlendirme)

`astro.config.mjs` dosyasındaki `redirects` nesnesine eski URL'lerinizi ekleyin:

```js
redirects: {
  '/eski-sayfa.html': '/yeni-sayfa',
  '/eski-hizmetler.html': '/tr/hizmetler',
},
```

Build sonrası bu yönlendirmeler hosting platformunuza göre (`_redirects`, `netlify.toml`, `vercel.json` gibi) dışa aktarılır.

## Deployment

`npm run build` komutu `dist/` klasöründe statik dosyaları oluşturur. İçeriği şu platformlara yükleyebilirsiniz:

- **Netlify** — `_redirects` desteğiyle
- **Vercel** — `vercel.json` ile
- **Cloudflare Pages** — `_redirects` ile
- **Kendi sunucu** — Nginx/Apache statik dosya sunumu

## Lisans

Özel — Cinerji Yapım