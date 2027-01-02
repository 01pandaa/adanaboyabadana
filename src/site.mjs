// Site genel ayarları — telefon, fiyat, ilçe gibi her şey buradan değişir.
// Değişiklikten sonra:  node build.mjs
export const SITE = {
  url: 'https://www.adanaboyabadana.com',     // asıl adres: canonical, sitemap, şema (CNAME ile aynı olmalı)
  liveUrl: 'https://www.adanaboyabadana.com', // blog sayfalarının kullandığı adres; url ile aynı tutun
  name: 'Adana Boya Badana',
  owner: 'Mikail Ağaç',
  org: 'Web Portal Faaliyetleri',
  orgUrl: 'https://webportalfaaliyetleri.com',
  phoneDisplay: '0545 194 40 26',
  phoneE164: '+905451944026',
  wa: '905451944026',
  city: 'Adana',
  geo: { lat: 36.9914, lng: 35.3308 }, // Adana merkez
  priceRange: '₺₺',
  priceUpdated: 'Aralık 2026',
  contentUpdated: '2027-01-02', // pageUpdated içinde olmayan sayfalar için sitemap lastmod
  // Tek tek güncellenen ana, hizmet, fiyat, ilçe ve SSS sayfalarının son içerik tarihi
  pageUpdated: {
    '/hizmetler/boya-badana': '2027-01-02',
  },
  // Doldurulursa <head> içine eklenir:
  gscVerification: '', // Search Console "HTML etiketi" doğrulama kodu (content değeri)
  ga4: '',             // GA4 ölçüm kimliği, örn. G-XXXXXXX
  openingHours: null,  // örn. 'Mo-Sa 08:00-19:00' — netleşince yazın, şemaya eklenir
};

export const WA_DEFAULT = 'Merhaba, Adana için boya badana / alçı / tadilat fiyatı almak istiyorum.';

// ---- TAHMİNİ FİYATLAR (TL) — kendi güncel rakamlarınızla değiştirin ----
// Boş daire, duvar + tavan, tek renk, standart su bazlı silikonlu boya, malzeme + işçilik.
export const FLAT_TYPES = [
  { id: '1+1', m2: '55–70 m²',   boya: [11000, 16000], alci: [14000, 22000], gun: '1–2 gün' },
  { id: '2+1', m2: '85–110 m²',  boya: [15000, 23000], alci: [20000, 32000], gun: '2–3 gün' },
  { id: '3+1', m2: '120–150 m²', boya: [20000, 31000], alci: [28000, 44000], gun: '3–4 gün' },
  { id: '4+1', m2: '160–200 m²', boya: [27000, 41000], alci: [36000, 58000], gun: '4–5 gün' },
];

// Hesaplayıcı katsayıları (assets/js/main.js bu değerleri sayfadan okur)
export const CALC = {
  badana: 0.7,        // ekonomik badana (plastik/tavan boyası) boyaya göre
  sadeceIscilik: 0.62,// malzemeyi müşteri alırsa
  tavansiz: 0.85,     // tavan boyanmayacaksa
  esyali: 1.12,       // eşyalı ev: taşıma + örtme
  renkDegisimi: 1.10, // koyu renkten açığa / üç kat gerektiren durum
};

export const UNIT_PRICES = [
  ['İç cephe duvar boyası (2 kat, malzeme dahil)', 'm²', '90 – 160 TL'],
  ['Tavan boyası / badana', 'm²', '60 – 110 TL'],
  ['Saten alçı (2 kat + zımpara)', 'm²', '160 – 280 TL'],
  ['Kara sıva / lokal sıva tamiri', 'm²', '250 – 450 TL'],
  ['Kartonpiyer montajı ve derz dolgusu', 'metre', '90 – 180 TL'],
  ['Dış cephe boyası (iskele hariç)', 'm²', '220 – 420 TL'],
  ['Rutubet / küf hazırlığı (kazıma + izolasyon astarı)', 'm²', '120 – 240 TL'],
];

export const SERVICES = [
  { slug: 'boya-badana', path: '/hizmetler/boya-badana', name: 'Boya & Badana', short: 'Silinebilir iç cephe boyası, tavan badanası, dış cephe ve rutubet hazırlığı.' },
  { slug: 'alci-siva', path: '/hizmetler/alci-siva', name: 'Alçı & Sıva', short: 'Saten alçı, kara sıva tamiri, çatlak onarımı, kartonpiyer ve derz işleri.' },
  { slug: 'tadilat', path: '/hizmetler/tadilat', name: 'Tadilat & Onarım', short: 'Boya öncesi ve sonrası küçük onarımlar, komple ya da kısmi tadilat.' },
];

export const DISTRICTS = [
  { slug: 'seyhan', name: 'Seyhan', path: '/adana/seyhan-boya-badana' },
  { slug: 'cukurova', name: 'Çukurova', path: '/adana/cukurova-boya-badana' },
  { slug: 'yuregir', name: 'Yüreğir', path: '/adana/yuregir-boya-badana' },
  { slug: 'saricam', name: 'Sarıçam', path: '/adana/saricam-boya-badana' },
];

export const JOB_TYPES = ['Boya', 'Badana', 'Alçı', 'Sıva', 'Tadilat'];
