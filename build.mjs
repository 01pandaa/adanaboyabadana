#!/usr/bin/env node
// Sıfır bağımlılıklı statik site üretici.  Kullanım:  node build.mjs
// src/ içindeki veriden HTML sayfaları, sitemap.xml, robots.txt ve temsili görselleri üretir.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, DISTRICTS } from './src/site.mjs';
import { layout, abs, blogState, hizmetState } from './src/layout.mjs';
import { homePage, boyaBadanaPage, alciSivaPage, tadilatPage, fiyatlarPage, sssPage, notFoundPage } from './src/pages-main.mjs';
import { districtPage } from './src/pages-districts.mjs';
import { existsSync } from 'node:fs';
import { HIZMETLER, hizmetPage, hizmetPath } from './src/pages-hizmet.mjs';
import { blogPage, postPage, postPath, POSTS } from './src/pages-blog.mjs';

const ROOT = dirname(fileURLToPath(import.meta.url));
const write = (file, content) => {
  const full = join(ROOT, file);
  mkdirSync(dirname(full), { recursive: true });
  writeFileSync(full, content);
  console.log('✓', file);
};

// Blog denetimleri: slug ve tarih benzersiz/biçimli, kapak fotoğrafının paylaşım görseli var
const slugs = new Set();
for (const p of POSTS) {
  if (!/^[a-z0-9-]+$/.test(p.slug) || slugs.has(p.slug)) throw new Error(`Blog: geçersiz ya da yinelenen slug → ${p.slug}`);
  slugs.add(p.slug);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(p.date)) throw new Error(`Blog: tarih biçimi hatalı → ${p.slug}`);
  if (!existsSync(join(ROOT, `assets/img/og/${p.photo}.jpg`))) throw new Error(`Blog: kapak fotoğrafının og görseli yok → ${p.photo}`);
  for (const k of ['title', 'desc', 'h1', 'lead', 'summary', 'dateText', 'read', 'eyebrow', 'content', 'faq']) if (!p[k]) throw new Error(`Blog: ${p.slug} yazısında "${k}" eksik`);
}
blogState.latest = POSTS.slice(0, 3).map((p) => ({ path: postPath(p), title: p.h1 }));

for (const h of HIZMETLER) if (!existsSync(join(ROOT, `assets/img/og/${h.photo}.jpg`))) throw new Error(`Hizmet: kapak fotoğrafının og görseli yok → ${h.photo}`);
hizmetState.list = HIZMETLER.map((h) => ({ path: hizmetPath(h), name: h.name }));

const pages = [
  { ...homePage(), priority: '1.0', changefreq: 'weekly' },
  { ...boyaBadanaPage(), priority: '0.9', changefreq: 'monthly' },
  { ...alciSivaPage(), priority: '0.9', changefreq: 'monthly' },
  { ...tadilatPage(), priority: '0.8', changefreq: 'monthly' },
  ...HIZMETLER.map((h) => ({ ...hizmetPage(h), priority: '0.8', changefreq: 'monthly' })),
  { ...fiyatlarPage(), priority: '0.9', changefreq: 'weekly' },
  ...DISTRICTS.map((d) => ({ ...districtPage(d), priority: '0.8', changefreq: 'monthly' })),
  { ...sssPage(), priority: '0.6', changefreq: 'monthly' },
  { ...blogPage(), priority: '0.6', changefreq: 'weekly' },
  ...POSTS.map((p) => ({ ...postPage(p), priority: '0.7', changefreq: 'monthly' })),
  notFoundPage(),
];

// Kalite kontrol: tek <h1>, benzersiz başlık/açıklama, kırık iç link yok
const paths = new Set(pages.map((p) => p.path));
const seen = { title: new Set(), desc: new Set() };
for (const p of pages) {
  // live: yayındaki alan adını asıl adres (canonical) olarak kullanan sayfalar
  const html = p.live ? layout(p).replaceAll(SITE.url, SITE.liveUrl) : layout(p);
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) throw new Error(`${p.path}: ${h1} adet <h1> var`);
  for (const k of ['title', 'desc']) {
    if (seen[k].has(p[k])) throw new Error(`${p.path}: yinelenen ${k}`);
    seen[k].add(p[k]);
  }
  if (!p.noindex && p.desc.length > 165) console.warn(`! ${p.path}: açıklama ${p.desc.length} karakter`);
  if (!p.noindex && p.title.length > 65) console.warn(`! ${p.path}: başlık ${p.title.length} karakter`);
  for (const m of html.matchAll(/href="(\/[^"#]*)(#[^"]*)?"/g)) {
    const href = m[1].split("?")[0];
    if (/\.(css|js|svg|png|xml|webmanifest|ico)$/.test(href)) continue;
    if (!paths.has(href)) throw new Error(`${p.path}: kırık iç link → ${href}`);
  }
  write(p.file, html);
}

// sitemap.xml + robots.txt
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.filter((p) => !p.noindex).map((p) => `  <url><loc>${p.live ? SITE.liveUrl + p.path : abs(p.path)}</loc><lastmod>${p.lastmod || SITE.pageUpdated[p.path] || SITE.contentUpdated}</lastmod><changefreq>${p.changefreq}</changefreq><priority>${p.priority}</priority></url>`).join('\n')}
</urlset>
`);
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`);

// Temsili önce/sonra görselleri (gerçek fotoğraflarla değiştirilebilir)
const room = ({ wall, floor, defects = '', label }) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="800" height="500" role="img" aria-label="${label}">
<defs><filter id="b"><feGaussianBlur stdDeviation="14"/></filter><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset="1" stop-color="#000" stop-opacity=".08"/></linearGradient></defs>
<rect width="800" height="380" fill="${wall}"/><rect width="800" height="380" fill="url(#g)"/>
${defects}
<rect y="380" width="800" height="120" fill="${floor}"/><rect y="372" width="800" height="14" fill="#f3efe7"/>
<g transform="translate(540 70)"><rect width="190" height="210" rx="4" fill="#f3efe7"/><rect x="12" y="12" width="78" height="186" fill="#bfe0ee"/><rect x="100" y="12" width="78" height="186" fill="#cfe9f3"/></g>
<g transform="translate(70 250)"><rect width="250" height="110" rx="14" fill="#33505a"/><rect x="-14" y="40" width="278" height="84" rx="14" fill="#3f6470"/></g>
</svg>`;
const crack = (d) => `<path d="${d}" fill="none" stroke="#5b5346" stroke-width="2.2" stroke-linecap="round" opacity=".75"/>`;
const stain = (x, y, rx, ry, c, o = 0.55) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" opacity="${o}" filter="url(#b)"/>`;
const hole = (x, y) => `<circle cx="${x}" cy="${y}" r="4" fill="#4a4338"/>`;
const visuals = {
  1: { once: { wall: '#d9cfae', defects: stain(200, 90, 170, 60, '#b89b4e') + stain(450, 240, 120, 70, '#a98f4f', 0.4) + hole(380, 140) + hole(420, 150) + hole(150, 180) + hole(470, 120) }, sonra: { wall: '#f4f1ea' } },
  2: { once: { wall: '#cfd6cf', defects: stain(620, 330, 150, 60, '#2f3a2f', 0.7) + stain(40, 330, 110, 70, '#39463a', 0.6) + stain(500, 30, 130, 40, '#4a5a4a', 0.5) + '<path d="M560 300l40-18 30 22 44-12 26 30-60 22-70-8z" fill="#e9e4d6" opacity=".8"/>' }, sonra: { wall: '#e3eee9' } },
  3: { once: { wall: '#d8d2c6', defects: crack('M0 40l90 22 60-14 110 30 80-10 120 26') + crack('M420 0l-14 70 22 60-18 90 12 60') + crack('M300 200l50 30 40-8 46 40') + '<rect x="120" y="120" width="130" height="90" fill="#c5bdad" opacity=".7"/><rect x="330" y="250" width="90" height="70" fill="#cbc4b6" opacity=".7"/>' }, sonra: { wall: '#eadfce' } },
};
for (const [id, v] of Object.entries(visuals)) {
  write(`assets/img/vaka-${id}-once.svg`, room({ ...v.once, floor: '#9a8468', label: 'Uygulama öncesi duvar (temsili)' }));
  write(`assets/img/vaka-${id}-sonra.svg`, room({ ...v.sonra, floor: '#b39a78', label: 'Uygulama sonrası duvar (temsili)' }));
}
console.log(`\n${pages.length} sayfa üretildi → ${SITE.url}`);
