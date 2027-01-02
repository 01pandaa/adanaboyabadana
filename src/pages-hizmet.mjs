// Ayrıntılı hizmet sayfaları. Her sayfa src/hizmet/<slug>.mjs dosyasıdır; kurallar için BLOG.md → "Sayfa büyütme".
import { readdirSync } from 'node:fs';
import { faqBlock, pageHero, quoteForm, relatedLinks, serviceSchema } from './layout.mjs';
import { photoSections } from './photos.mjs';

const dir = new URL('./hizmet/', import.meta.url);
export const HIZMETLER = [];
for (const f of readdirSync(dir).filter((x) => x.endsWith('.mjs')).sort()) {
  const h = (await import(new URL(f, dir))).default;
  if (f !== `${h.slug}.mjs`) throw new Error(`Hizmet: dosya adı slug ile uyuşmuyor → ${f}`);
  for (const k of ['name', 'updated', 'title', 'desc', 'h1', 'lead', 'photo', 'design', 'theme', 'eyebrow', 'content', 'faq', 'layout']) if (!h[k]) throw new Error(`Hizmet: ${h.slug} sayfasında "${k}" eksik`);
  HIZMETLER.push(h);
}
export const hizmetPath = (h) => `/hizmetler/${h.slug}`;

export function hizmetPage(h) {
  const path = hizmetPath(h);
  const crumbs = [{ name: 'Ana Sayfa', path: '/' }, { name: h.name, path }];
  return {
    path, file: `hizmetler/${h.slug}.html`, lastmod: h.updated, title: h.title, desc: h.desc, theme: h.theme, ogPhoto: h.photo, crumbs, faq: h.faq,
    schemas: [serviceSchema({ name: h.name, description: h.desc, path })],
    body: `
${pageHero({ h1: h.h1, lead: h.lead, waText: h.waText, crumbs, photo: h.photo, design: h.design, eyebrow: h.eyebrow, jump: h.jump })}
${photoSections(h.content, { layout: h.layout, photos: h.photos })}
${faqBlock(h.faq, h.faqTitle || 'Sık Sorulan Sorular')}
${quoteForm({ job: h.job || 'Boya' })}
${relatedLinks(path)}`,
  };
}
