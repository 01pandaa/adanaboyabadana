import { SITE, SERVICES, DISTRICTS, JOB_TYPES, FLAT_TYPES, WA_DEFAULT } from './site.mjs';
import { img, jumpNav } from './photos.mjs';

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const abs = (p) => SITE.url + (p === '/' ? '/' : p);
export const waLink = (text = WA_DEFAULT) => `https://wa.me/${SITE.wa}?text=${encodeURIComponent(text)}`;
export const tl = (n) => n.toLocaleString('tr-TR');
const jsonld = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;

const ICON = {
  phone: '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1z"/></svg>',
  wa: '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.15l-.3-.18-3 .78.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.25-.12-1.46-.72-1.69-.8-.22-.08-.39-.12-.55.12-.16.25-.63.8-.78.97-.14.16-.29.18-.53.06a6.7 6.7 0 0 1-3.34-2.92c-.25-.43.25-.4.72-1.34.08-.16.04-.3-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.06-.65.3-.22.25-.86.84-.86 2.05s.88 2.38 1 2.54c.12.16 1.73 2.64 4.19 3.7 1.56.67 2.17.73 2.95.61.47-.07 1.46-.6 1.66-1.17.2-.58.2-1.07.14-1.17-.06-.1-.22-.16-.47-.28z"/></svg>',
};

// build.mjs en yeni blog yazılarını buraya yazar; "İlgili Sayfalar" bloğunda gösterilir.
export const blogState = { latest: [] };
// build.mjs ayrıntılı hizmet sayfalarını (src/hizmet/) buraya yazar; alt bilgi ve "İlgili Sayfalar" kullanır.
export const hizmetState = { list: [] };

/* ---------- Schema ---------- */
export function businessSchema() {
  const o = {
    '@context': 'https://schema.org',
    '@type': ['HousePainter', 'HomeAndConstructionBusiness'],
    '@id': SITE.url + '/#isletme',
    name: SITE.name,
    description: 'Adana merkezde uygun fiyatlı iç ve dış cephe boya, badana, saten alçı, sıva ve tadilat işleri. Ücretsiz keşif ve yazılı teklif.',
    url: SITE.url + '/',
    telephone: SITE.phoneE164,
    priceRange: SITE.priceRange,
    image: SITE.url + '/assets/img/og.png',
    logo: SITE.url + '/assets/img/icon-512.png',
    founder: { '@type': 'Person', name: SITE.owner },
    parentOrganization: { '@type': 'Organization', name: SITE.org, url: SITE.orgUrl },
    address: { '@type': 'PostalAddress', addressLocality: 'Adana', addressRegion: 'Adana', addressCountry: 'TR' },
    geo: { '@type': 'GeoCoordinates', latitude: SITE.geo.lat, longitude: SITE.geo.lng },
    areaServed: [
      { '@type': 'City', name: 'Adana' },
      ...DISTRICTS.map((d) => ({ '@type': 'AdministrativeArea', name: `${d.name}, Adana` })),
    ],
    contactPoint: { '@type': 'ContactPoint', telephone: SITE.phoneE164, contactType: 'customer service', areaServed: 'TR', availableLanguage: 'Turkish' },
    hasOfferCatalog: {
      '@type': 'OfferCatalog', name: 'Hizmetler',
      itemListElement: SERVICES.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, url: abs(s.path) } })),
    },
  };
  if (SITE.openingHours) o.openingHours = SITE.openingHours;
  return o;
}

export const serviceSchema = ({ name, description, path, area }) => ({
  '@context': 'https://schema.org', '@type': 'Service',
  name, description, url: abs(path), serviceType: name,
  provider: { '@id': SITE.url + '/#isletme' },
  areaServed: area ? { '@type': 'AdministrativeArea', name: `${area}, Adana` } : { '@type': 'City', name: 'Adana' },
});

const breadcrumbSchema = (crumbs) => ({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: abs(c.path) })),
});

const faqSchema = (faq) => ({
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
});

/* ---------- Bileşenler ---------- */
export const ctaButtons = (waText, cls = '') => `
<div class="cta-row ${cls}">
  <a class="btn btn-wa" href="${waLink(waText)}" target="_blank" rel="noopener">${ICON.wa} WhatsApp'tan Fiyat Al</a>
  <a class="btn btn-call" href="tel:${SITE.phoneE164}">${ICON.phone} ${SITE.phoneDisplay}</a>
</div>`;

export const faqBlock = (faq, title = 'Sık Sorulan Sorular') => `
<section class="section" id="sss" aria-labelledby="sss-baslik">
  <div class="wrap narrow">
    <h2 id="sss-baslik">${title}</h2>
    <div class="faq">
      ${faq.map(([q, a]) => `<details><summary><h3>${esc(q)}</h3></summary><p>${esc(a)}</p></details>`).join('\n      ')}
    </div>
  </div>
</section>`;

export function quoteForm({ district = '', job = '', title = 'Adana Merkez Ücretsiz Keşif / Fiyat Al' } = {}) {
  const opt = (v, sel) => `<option${v === sel ? ' selected' : ''}>${v}</option>`;
  return `
<section class="section quote" id="teklif" aria-labelledby="teklif-baslik">
  <div class="wrap quote-grid">
    <div>
      <h2 id="teklif-baslik">${title}</h2>
      <p>Dört bilgiyi seçin, mesajınız hazır olarak WhatsApp'ta açılsın. Aynı gün içinde dönüş yapıp keşif için uygun saati birlikte belirleriz. Keşif ücretsizdir; fiyat, duvarları yerinde gördükten sonra yazılı olarak netleşir.</p>
      <ul class="ticks">
        <li>Seyhan, Çukurova, Yüreğir ve Sarıçam'da ücretsiz keşif</li>
        <li>Kalem kalem yazılı teklif: malzeme, işçilik, süre</li>
        <li>Fotoğraf gönderirseniz keşiften önce tahmini aralık</li>
      </ul>
      <p class="muted">Telefonla konuşmak isterseniz: <a href="tel:${SITE.phoneE164}"><strong>${SITE.phoneDisplay}</strong></a></p>
    </div>
    <form class="card form" data-quote action="https://wa.me/${SITE.wa}" method="get" target="_blank">
      <input type="hidden" name="text" value="${esc(WA_DEFAULT)}">
      <label>Daire tipi
        <select data-f="daire" required>
          ${FLAT_TYPES.map((f) => opt(f.id, '2+1')).join('')}<option>Müstakil / Villa</option><option>İşyeri / Ofis</option>
        </select>
      </label>
      <label>İlçe
        <select data-f="ilce" required>
          ${DISTRICTS.map((d) => opt(d.name, district || 'Seyhan')).join('')}<option>Diğer (Adana)</option>
        </select>
      </label>
      <label>İş türü
        <select data-f="is" required>
          ${JOB_TYPES.map((j) => opt(j, job || 'Boya')).join('')}
        </select>
      </label>
      <label>Telefon numaranız
        <input data-f="tel" type="tel" inputmode="tel" autocomplete="tel" placeholder="05xx xxx xx xx" pattern="[0-9 +()]{10,17}" required>
      </label>
      <button class="btn btn-wa btn-block" type="submit">${ICON.wa} Ücretsiz Keşif İste</button>
      <p class="fineprint">Bilgileriniz yalnızca size dönüş yapmak için kullanılır; form bu sitede saklanmaz, doğrudan WhatsApp'a iletilir.</p>
    </form>
  </div>
</section>`;
}

export const relatedLinks = (currentPath) => `
<section class="section alt" aria-labelledby="ilgili-baslik">
  <div class="wrap">
    <h2 id="ilgili-baslik">İlgili Sayfalar</h2>
    <div class="link-grid">
      <div><h3>Hizmetler</h3><ul>
        ${SERVICES.filter((s) => s.path !== currentPath).map((s) => `<li><a href="${s.path}">Adana ${esc(s.name)}</a></li>`).join('')}
        ${hizmetState.list.filter((h) => h.path !== currentPath).map((h) => `<li><a href="${h.path}">Adana ${esc(h.name)}</a></li>`).join('')}
        <li><a href="/fiyatlar">Boya badana fiyatları ve hesaplayıcı</a></li>
      </ul></div>
      <div><h3>Hizmet Bölgeleri</h3><ul>
        ${DISTRICTS.filter((d) => d.path !== currentPath).map((d) => `<li><a href="${d.path}">${d.name} boya badana</a></li>`).join('')}
      </ul></div>
      <div><h3>Bilgi</h3><ul>
        ${blogState.latest.filter((b) => b.path !== currentPath).slice(0, 2).map((b) => `<li><a href="${b.path}">${b.title}</a></li>`).join('')}
        <li><a href="/sss">Sık sorulan sorular</a></li>
        <li><a href="/#surec">Keşif → Teklif → Uygulama süreci</a></li>
        <li><a href="/#teklif">Ücretsiz keşif formu</a></li>
      </ul></div>
    </div>
  </div>
</section>`;

// design: tam (tam genişlik foto) | tam-ters | bolme (çerçeveli foto) | kemer | kenar (kenara yaslı) | kenar-ters | kart (foto üstüne kart) | kart-sag
export const pageHero = ({ h1, lead, waText, crumbs, photo, design = 'tam', eyebrow = '', jump = [] }) => `
<section class="ph ph-${design}">
  <div class="ph-foto">${img(photo, { eager: true, sizes: /^(tam|kart)/.test(design) ? '100vw' : '(max-width:900px) 100vw, 560px' })}</div>
  <div class="wrap ph-ic"><div class="ph-metin">
    <nav class="crumbs" aria-label="Sayfa yolu"><ol>${crumbs.map((c, i) => i === crumbs.length - 1 ? `<li aria-current="page">${c.name}</li>` : `<li><a href="${c.path}">${c.name}</a></li>`).join('')}</ol></nav>
    ${eyebrow ? `<p class="eyebrow">${eyebrow}</p>` : ''}
    <h1>${h1}</h1>
    <p class="lead">${lead}</p>
    ${ctaButtons(waText)}
  </div></div>
</section>
${jump.length ? jumpNav(jump) : ''}`;

/* ---------- Sayfa iskeleti ---------- */
export function layout({ path, title, desc, body, crumbs, faq, schemas = [], noindex = false, theme = '', ogPhoto = '', ogType = 'website' }) {
  const canonical = abs(path);
  const og = ogPhoto ? `${SITE.liveUrl}/assets/img/og/${ogPhoto}.jpg` : `${SITE.url}/assets/img/og.png`;
  const all = [businessSchema(), ...schemas];
  if (crumbs && crumbs.length > 1) all.push(breadcrumbSchema(crumbs));
  if (faq && faq.length) all.push(faqSchema(faq));
  const cur = (p) => (p === path ? ' aria-current="page"' : '');
  return `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
${noindex ? '<meta name="robots" content="noindex, follow">' : `<link rel="canonical" href="${canonical}">`}
<meta name="theme-color" content="#0f4c5c">
<meta name="format-detection" content="telephone=yes">
<meta name="geo.region" content="TR-01">
<meta name="geo.placename" content="Adana">
<meta name="geo.position" content="${SITE.geo.lat};${SITE.geo.lng}">
<meta name="ICBM" content="${SITE.geo.lat}, ${SITE.geo.lng}">
<meta property="og:type" content="${ogType}">
<meta property="og:locale" content="tr_TR">
<meta property="og:site_name" content="${esc(SITE.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${og}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${og}">
${SITE.gscVerification ? `<meta name="google-site-verification" content="${esc(SITE.gscVerification)}">\n` : ''}<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="stylesheet" href="/assets/css/style.css?v=3">
${all.map(jsonld).join('\n')}
${SITE.ga4 ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${SITE.ga4}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${SITE.ga4}');</script>` : ''}
</head>
<body>
<a class="skip" href="#icerik">İçeriğe geç</a>
<header class="site-header">
  <div class="wrap header-row">
    <a class="logo" href="/" aria-label="${esc(SITE.name)} ana sayfa">
      <svg width="34" height="34" viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="11" fill="#0f4c5c"/><rect x="9" y="10" width="26" height="11" rx="3" fill="#f6a13a"/><path d="M35 15.5h4v9H24v5" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><rect x="21" y="29" width="6" height="11" rx="2" fill="#fff"/></svg>
      <span>Adana <strong>Boya Badana</strong></span>
    </a>
    <nav class="main-nav" aria-label="Ana menü">
      <a href="/hizmetler/boya-badana"${cur('/hizmetler/boya-badana')}>Boya Badana</a>
      <a href="/hizmetler/alci-siva"${cur('/hizmetler/alci-siva')}>Alçı Sıva</a>
      <a href="/hizmetler/tadilat"${cur('/hizmetler/tadilat')}>Tadilat</a>
      <a href="/fiyatlar"${cur('/fiyatlar')}>Fiyatlar</a>
      <a href="/#bolgeler">Bölgeler</a>
      <a href="/blog"${cur('/blog')}>Blog</a>
      <a href="/sss"${cur('/sss')}>SSS</a>
    </nav>
    <a class="btn btn-call header-call" href="tel:${SITE.phoneE164}">${ICON.phone}<span>${SITE.phoneDisplay}</span></a>
  </div>
</header>
<main id="icerik"${theme ? ` class="t-${theme}"` : ''}>
${body}
</main>
<footer class="site-footer">
  <div class="wrap footer-grid">
    <div>
      <p class="footer-brand">Adana <strong>Boya Badana</strong></p>
      <p>Adana merkezde uygun fiyatlı boya, badana, alçı, sıva ve tadilat işleri. Ücretsiz keşif, yazılı teklif.</p>
      <p><a href="tel:${SITE.phoneE164}">${SITE.phoneDisplay}</a><br><a href="${waLink()}" target="_blank" rel="noopener">WhatsApp'tan yazın</a></p>
    </div>
    <nav aria-label="Hizmetler"><h2>Hizmetler</h2><ul>
      ${SERVICES.map((s) => `<li><a href="${s.path}">${esc(s.name)}</a></li>`).join('')}
      ${hizmetState.list.map((h) => `<li><a href="${h.path}">${esc(h.name)}</a></li>`).join('')}
      <li><a href="/fiyatlar">Fiyatlar</a></li><li><a href="/blog">Blog</a></li><li><a href="/sss">Sık Sorulan Sorular</a></li>
    </ul></nav>
    <nav aria-label="Hizmet bölgeleri"><h2>Hizmet Bölgeleri</h2><ul>
      ${DISTRICTS.map((d) => `<li><a href="${d.path}">${d.name} Boya Badana</a></li>`).join('')}
    </ul></nav>
  </div>
  <div class="wrap footer-bottom">
    <p>© <span data-year>2026</span> ${SITE.name} · Sorumlu: ${SITE.owner} · Sitedeki fiyatlar tahminidir, keşif sonrası yazılı teklifle netleşir. Fotoğraflar temsilidir.</p>
    <p class="signature">Tasarım &amp; SEO: <a href="${SITE.orgUrl}" target="_blank" rel="noopener">Mikail Ağaç — Web Portal Faaliyetleri (webportalfaaliyetleri.com)</a></p>
  </div>
</footer>
<div class="sticky-cta" role="region" aria-label="Hızlı iletişim">
  <a class="btn btn-call" href="tel:${SITE.phoneE164}">${ICON.phone} Hemen Ara</a>
  <a class="btn btn-wa" href="${waLink()}" target="_blank" rel="noopener">${ICON.wa} WhatsApp</a>
</div>
<script src="/assets/js/main.js" defer></script>
</body>
</html>
`;
}
