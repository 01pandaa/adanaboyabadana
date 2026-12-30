// Blog. Her yazı src/posts/ içinde ayrı bir dosyadır (YYYY-AA-GG-slug.mjs).
// Yeni yazı eklemek için BLOG.md dosyasındaki kurallara bakın, sonra: node build.mjs
import { readdirSync } from 'node:fs';
import { SITE } from './site.mjs';
import { faqBlock, pageHero, quoteForm, relatedLinks } from './layout.mjs';
import { img, photoSections } from './photos.mjs';

const LIVE = SITE.liveUrl;
const dir = new URL('./posts/', import.meta.url);
const files = readdirSync(dir).filter((f) => f.endsWith('.mjs')).sort().reverse(); // en yeni en üstte
export const POSTS = [];
for (const f of files) {
  const p = (await import(new URL(f, dir))).default;
  if (!f.startsWith(`${p.date}-${p.slug}`)) throw new Error(`Dosya adı tarih ve slug ile uyuşmuyor: ${f}`);
  POSTS.push(p);
}
export const postPath = (p) => `/blog/${p.slug}`;

const otherPosts = (p) => {
  const others = POSTS.filter((x) => x.slug !== p.slug).slice(0, 3);
  if (!others.length) return '';
  return `<section class="section alt" aria-labelledby="diger-baslik"><div class="wrap narrow">
  <h2 id="diger-baslik">Diğer Yazılar</h2>
  <ul class="plain">${others.map((o) => `<li><a href="${postPath(o)}">${o.h1}</a> — ${o.summary}</li>`).join('')}</ul>
  <p><a class="more" href="/blog">Tüm yazılar</a></p>
</div></section>`;
};

export function postPage(p) {
  const path = postPath(p);
  const crumbs = [{ name: 'Ana Sayfa', path: '/' }, { name: 'Blog', path: '/blog' }, { name: p.h1.replace('?', ''), path }];
  return {
    path, file: `blog/${p.slug}.html`, live: true, lastmod: p.date, ogType: 'article',
    title: p.title, desc: p.desc, theme: 'blog', ogPhoto: p.photo, crumbs, faq: p.faq,
    schemas: [{
      '@context': 'https://schema.org', '@type': 'BlogPosting', headline: p.title, description: p.desc,
      image: `${LIVE}/assets/img/og/${p.photo}.jpg`, datePublished: p.date, dateModified: p.date, inLanguage: 'tr-TR',
      mainEntityOfPage: LIVE + path,
      author: { '@type': 'Organization', name: SITE.name, url: LIVE + '/' }, publisher: { '@id': LIVE + '/#isletme' },
    }],
    body: `
${pageHero({ h1: p.h1, lead: p.lead, waText: p.waText || 'Merhaba, sitenizdeki yazıyı okudum. Fiyat almak istiyorum.', crumbs, photo: p.photo, design: 'bolme', eyebrow: p.eyebrow, jump: p.jump })}
<div class="wrap yazi-bilgi"><p>Yayın tarihi: <time datetime="${p.date}">${p.dateText}</time> · ${p.read}</p></div>
${photoSections(p.content, { layout: 'yan', photos: p.photos })}
${faqBlock(p.faq, p.faqTitle || 'Sık Sorulan Sorular')}
${otherPosts(p)}
${quoteForm({ job: p.job || 'Boya' })}
${relatedLinks(path)}`,
  };
}

export function blogPage() {
  const crumbs = [{ name: 'Ana Sayfa', path: '/' }, { name: 'Blog', path: '/blog' }];
  return {
    path: '/blog', file: 'blog.html', live: true, lastmod: POSTS[0].date, theme: 'blog', ogPhoto: POSTS[0].photo, crumbs,
    title: 'Boya Badana Blogu | Adana İçin Boya, Alçı ve Rutubet Rehberi',
    desc: 'Adana\'daki evler için boya, badana, alçı ve rutubet üzerine pratik rehberler: doğru hazırlık, malzeme seçimi ve maliyeti düşüren ipuçları.',
    body: `
<section class="page-hero"><div class="wrap">
  <nav class="crumbs" aria-label="Sayfa yolu"><ol><li><a href="/">Ana Sayfa</a></li><li aria-current="page">Blog</li></ol></nav>
  <h1>Boya, Alçı ve Rutubet Rehberi</h1>
  <p class="lead">Boyatmadan önce bilmeniz gerekenler: duvarı tanıma, doğru hazırlık ve Adana iklimine uygun uygulama.</p>
</div></section>
<section class="section"><div class="wrap yazi-liste">
  ${POSTS.map((p) => `<article class="card yazi"><a class="yazi-foto" href="${postPath(p)}" tabindex="-1" aria-hidden="true">${img(p.photo)}</a><div>
    <p class="muted"><time datetime="${p.date}">${p.dateText}</time> · ${p.read}</p>
    <h2><a href="${postPath(p)}">${p.h1}</a></h2><p>${p.summary}</p><a class="more" href="${postPath(p)}">Yazıyı okuyun</a></div></article>`).join('\n  ')}
</div></section>
${relatedLinks('/blog')}`,
  };
}
