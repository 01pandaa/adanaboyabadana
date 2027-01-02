// İşçilik fotoğrafları ve sayfa tasarımları. Görseller temsilidir (assets/img/foto).
// Gerçek iş fotoğrafıyla değiştirmek için aynı ada sahip .webp ve -640.webp dosyalarını yenileyin.
export const PHOTOS = {
  'ic-cephe-boya': [1200, 800, 'Boya ustası oturma odası duvarını ruloyla boyuyor, süpürgelik ve pervazlar bantlı'],
  'macun-yuzey': [1024, 682, 'Usta spatulayla duvardaki çivi deliklerini ve kırıkları macunla dolduruyor'],
  'tavan-badana': [1200, 800, 'Tavan uzatmalı ruloyla mat beyaza boyanıyor, eşyalar naylonla örtülü'],
  'rutubet-kazima': [1024, 682, 'Maskeli usta pencere altındaki rutubetli ve kabarmış boyayı kazıyor'],
  'rutubet-astar': [1024, 682, 'Usta kazınıp tamir edilmiş duvarın alt kısmına fırçayla izolasyon astarı sürüyor'],
  'folyo-testi': [1024, 682, 'Duvara bantlanmış alüminyum folyonun köşesi kaldırılarak nem kontrol ediliyor'],
  'ofis-boyama': [1024, 682, 'Mesai sonrası ofiste masalar örtülü, usta duvarı ruloyla boyuyor'],
  'dis-cephe-boya': [1024, 682, 'İskelede iki usta apartmanın dış cephesini boyuyor, cephenin yarısı yenilenmiş'],
  'saten-alci': [1024, 682, 'Alçı ustası çelik mala ile duvara saten alçı çekiyor'],
  'kara-siva': [1024, 682, 'Usta tuğla duvara çekilen kara sıvayı mastarla düzeltiyor'],
  'catlak-file-bant': [1024, 682, 'Kapı köşesindeki çatlağa file bant yapıştırılıp alçı çekiliyor'],
  'kartonpiyer': [1024, 682, 'Usta merdiven üzerinde tavan birleşimine kartonpiyer yerleştiriyor'],
  'tadilat': [1024, 682, 'Tadilattaki salonda bir usta duvar zımparalıyor, diğeri süpürgelik takıyor'],
  'kapi-pervaz-boya': [1200, 800, 'Kapı pervazı fırçayla beyaza boyanıyor, kapı kolu bantla korunmuş'],
  'kesif-olcum': [1024, 682, 'Usta boş dairede lazer metreyle duvar ölçüsü alıyor'],
  'renk-secimi': [1024, 682, 'Ev sahibi ve boya ustası duvardaki renk denemelerini birlikte inceliyor'],
  'seyhan-eski-daire': [1024, 682, 'Yüksek tavanlı eski dairede usta merdiven üzerinde duvarı boyuyor'],
  'cukurova-boya': [1024, 682, 'Göl manzaralı modern dairede yeşil aksan duvarı ruloyla boyanıyor'],
  'yuregir-mustakil': [1024, 682, 'Bahçeli müstakil evin dış duvarına badana yapılıyor'],
  'saricam-villa': [1024, 682, 'Dubleks villanın dış cephesi iskele üzerinde boyanıyor'],
};

export function img(name, { sizes = '(max-width:900px) 100vw, 560px', eager = false } = {}) {
  const p = PHOTOS[name];
  if (!p) throw new Error('Fotoğraf yok: ' + name);
  const [w, h, alt] = p;
  const base = `/assets/img/foto/${name}`;
  return `<img src="${base}.webp" srcset="${base}-640.webp 640w, ${base}.webp ${w}w" sizes="${sizes}" width="${w}" height="${h}" alt="${alt}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}

export const figure = (name, caption, cls = '') => `<figure class="foto ${cls}">${img(name)}<figcaption>${caption}</figcaption></figure>`;

const slug = (s) => s.toLocaleLowerCase('tr').replace(/<[^>]+>/g, '').replace(/[çğıöşü]/g, (c) => ({ ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u' }[c])).replace(/&[a-z]+;/g, ' ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// <h2> başlıklarına göre bölümlere ayırır; fotoğrafı olan bölümler seçilen düzende gösterilir.
// layout: zigzag (sağ-sol dönüşümlü) | cards (fotoğraflı kart ızgarası) | bant (renkli panel) | yan (metin içinde)
export function photoSections(html, { layout, photos }) {
  const parts = html.split(/(?=<h2[ >])/).map((s) => s.trim()).filter(Boolean);
  const used = new Set();
  const items = parts.map((raw) => {
    const title = raw.match(/<h2[^>]*>(.*?)<\/h2>/)?.[1] ?? '';
    const id = raw.match(/^<h2[^>]*id="([^"]+)"/)?.[1] ?? slug(title);
    const body = raw.replace(/^<h2(?![^>]*id=)/, `<h2 id="${id}"`);
    const ph = photos[title];
    if (ph) used.add(title);
    return { body, ph };
  });
  for (const t of Object.keys(photos)) if (!used.has(t)) throw new Error('Fotoğraf bölümü bulunamadı: ' + t);
  let out = '', cards = [];
  const flush = () => { if (cards.length) { out += `<div class="foto-cards">${cards.join('')}</div>`; cards = []; } };
  for (const { body, ph } of items) {
    if (layout === 'cards' && ph) { cards.push(`<article class="card foto-card">${figure(ph[0], ph[1])}<div class="foto-card-body">${body}</div></article>`); continue; }
    flush();
    if (!ph) out += `<div class="duz">${body}</div>`;
    else if (layout === 'yan') out += `<div class="duz">${body.replace(/<\/h2>/, `</h2>${figure(ph[0], ph[1], 'yan')}`)}</div>`;
    else out += `<div class="satir ${layout}"><div>${body}</div>${figure(ph[0], ph[1])}</div>`;
  }
  flush();
  return `<section class="section"><div class="wrap prose-w">${out}</div></section>`;
}

export const jumpNav = (links) => `<nav class="jump" aria-label="Bu sayfada"><div class="wrap">${links.map(([id, t]) => `<a href="#${id}">${t}</a>`).join('')}</div></nav>`;
