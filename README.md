# adanaboyabadana.com — Adana Boya Badana

Adana merkez (Seyhan, Çukurova, Yüreğir, Sarıçam) için boya, badana, alçı, sıva ve tadilat yerel SEO sitesi.
Bağımlılıksız statik site: HTML dosyaları depoda hazır durur, yayın için derleme adımı gerekmez.

## Dosya ağacı

```
├── index.html                      /                       Ana sayfa
├── fiyatlar.html                   /fiyatlar               Fiyatlar + hesaplayıcı
├── sss.html                        /sss                    Sık sorulan sorular
├── 404.html
├── hizmetler/
│   ├── boya-badana.html            /hizmetler/boya-badana
│   ├── alci-siva.html              /hizmetler/alci-siva
│   └── tadilat.html                /hizmetler/tadilat
├── adana/
│   ├── seyhan-boya-badana.html     /adana/seyhan-boya-badana
│   ├── cukurova-boya-badana.html   /adana/cukurova-boya-badana
│   ├── yuregir-boya-badana.html    /adana/yuregir-boya-badana
│   └── saricam-boya-badana.html    /adana/saricam-boya-badana
├── assets/
│   ├── css/style.css               Tek stil dosyası
│   ├── js/main.js                  Form → WhatsApp, hesaplayıcı, önce/sonra sürgüsü
│   └── img/                        og.png, ikonlar, temsili önce/sonra görselleri
├── sitemap.xml, robots.txt         build.mjs tarafından üretilir
├── favicon.svg, site.webmanifest
├── CNAME, .nojekyll                GitHub Pages
├── vercel.json                     Vercel (cleanUrls)
├── _headers, _redirects            Cloudflare Pages
├── BLOG.md                         Blog yazım kuralları ve konu sırası
├── build.mjs                       Üretici (node build.mjs)
└── src/
    ├── site.mjs                    Telefon, fiyatlar, ilçeler, hizmetler — AYARLAR BURADA
    ├── layout.mjs                  Sayfa iskeleti, meta etiketleri, JSON-LD şemaları, ortak bileşenler
    ├── pages-main.mjs              Ana sayfa, hizmetler, fiyatlar, SSS içerikleri
    ├── pages-districts.mjs         İlçe sayfalarının içerikleri
    ├── pages-blog.mjs              Blog listesi ve yazı şablonu
    └── posts/                      Her blog yazısı ayrı dosya (YYYY-AA-GG-slug.mjs)
```

## Değişiklik yapmak

HTML dosyalarını elle düzenlemeyin; `src/` içinde değiştirip yeniden üretin:

```bash
node build.mjs        # tüm sayfaları, sitemap.xml ve robots.txt dosyasını yeniden üretir
npm run dev           # üretir ve http://localhost:4173 adresinde önizler
```

- **Fiyatlar:** `src/site.mjs` → `FLAT_TYPES`, `UNIT_PRICES`, `CALC`, `priceUpdated`
- **Telefon / WhatsApp:** `src/site.mjs` → `SITE`
- **İşçilik fotoğrafları ve sayfa tasarımları:** `src/photos.mjs` ve `assets/img/foto/` (görseller temsilidir; aynı adla gerçek fotoğraf konabilir)
- **Yeni blog yazısı:** `src/posts/` içine dosya (kurallar: BLOG.md)
- **Yeni ayrıntılı hizmet sayfası:** `src/hizmet/` içine dosya (kurallar: BLOG.md → Sayfa büyütme)
- **Yeni ilçe:** `src/site.mjs` → `DISTRICTS` listesine satır + `src/pages-districts.mjs` → `CONTENT` içine içerik, `DESIGN` içine tasarım
- **Search Console / GA4:** `src/site.mjs` → `gscVerification`, `ga4`
- **Gerçek iş fotoğrafları:** `assets/img/vaka-1-once.svg` vb. yerine kendi fotoğraflarınızı koyup `src/pages-main.mjs` içindeki `CASES` metinlerini ve görsel yollarını güncelleyin

Üretici her çalıştığında şunları denetler: sayfa başına tek `<h1>`, benzersiz başlık ve açıklama, kırık iç link olmaması.

## Yayın

Uzantısız adresler (`/fiyatlar`) üç platformda da ek ayar gerektirmeden çalışır.

- **GitHub Pages:** Settings → Pages → Branch: `main` / root. Custom domain: `www.adanaboyabadana.com` (CNAME dosyası hazır).
- **Vercel:** Framework: Other, build komutu yok, çıktı dizini: kök. `vercel.json` hazır.
- **Cloudflare Pages:** Build komutu yok, çıktı dizini: `/`. `_headers` ve `_redirects` hazır.
