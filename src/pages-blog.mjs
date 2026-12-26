// Blog yazıları. Yeni yazı: aşağıdaki POSTS listesine bir kayıt ekleyin ve node build.mjs çalıştırın.
import { SITE, UNIT_PRICES } from './site.mjs';
import { ctaButtons, faqBlock, pageHero, quoteForm, relatedLinks } from './layout.mjs';
import { img, photoSections } from './photos.mjs';

const rutubetFiyat = UNIT_PRICES.find(([ad]) => ad.startsWith('Rutubet'))[2];
const LIVE = SITE.liveUrl;

export const POSTS = [
  {
    slug: 'rutubetli-duvar-nasil-boyanir',
    date: '2026-12-26', dateText: '26 Aralık 2026', read: '5 dakikalık okuma',
    title: 'Rutubetli Duvar Nasıl Boyanır? Adana İçin Adım Adım Rehber',
    desc: 'Rutubetli duvar boyanmadan önce nemin kaynağı nasıl bulunur, küf nasıl temizlenir, hangi astar ve boya kullanılır? Adana evleri için adım adım rehber.',
    h1: 'Rutubetli Duvar Nasıl Boyanır?',
    lead: 'Kabaran boyanın üstünden geçmek sorunu en fazla birkaç ay saklar. Önce nemin nereden geldiğini bulun, sonra duvarı kurutup doğru sırayla boyayın.',
    summary: 'Nemin kaynağını folyo testiyle bulun, duvarı doğru sırayla hazırlayın, boyanın yeniden kabarmasını önleyin.',
    photo: 'rutubet-astar', eyebrow: 'Rehber · Rutubet ve küf',
    jump: [['kisa-cevap', 'Kısa cevap'], ['kaynak', 'Kaynağı bulma'], ['folyo-testi', 'Folyo testi'], ['adimlar', 'Boyama adımları'], ['hatalar', 'Hatalar'], ['maliyet', 'Maliyet'], ['sss', 'Sorular']],
    photos: { 'Evde Yapabileceğiniz Folyo Testi': ['folyo-testi', 'Folyonun hangi yüzünün ıslandığı, nemin nereden geldiğini gösterir.'], 'Rutubetli Duvar Boyama: 7 Adım': ['rutubet-kazima', 'Kabaran katman, sağlam zemine ulaşana kadar kazınır.'] },
    content: `
    <h2 id="kisa-cevap">Kısa Cevap</h2>
    <p><strong>Rutubetli duvar ıslakken boyanmaz.</strong> Önce nemin kaynağı giderilir, kabaran boya ve çürük alçı kazınır, küf temizlenir ve duvar kurutulur. Sonra sıva ya da alçı tamiri yapılır, izolasyon astarı sürülür ve en son iki kat küf dirençli boya atılır. Kaynak duruyorsa en pahalı boya da kabarır.</p>

    <h2 id="neden-kis">Adana'da Rutubet Neden Kışın Ortaya Çıkar?</h2>
    <p>Adana deyince akla yaz sıcağı gelir, ama yıllık yağışın yaklaşık yarısı aralık, ocak ve şubatta düşer. Meteoroloji Genel Müdürlüğü'nün 1991–2020 ortalamalarına göre aralıkta metrekareye 143, ocakta 111 milimetre yağış düşer. Ağustosta bu rakam 10 milimetredir (<a href="https://mgm.gov.tr/veridegerlendirme/il-ve-ilceler-istatistik.aspx?k=H&amp;m=ADANA" target="_blank" rel="noopener">MGM Adana istatistikleri</a>).</p>
    <p>Yazın fark edilmeyen bir cephe çatlağı ya da dam kusuru, aralık yağmurlarıyla iç duvarda lekeye dönüşür. Aynı aylarda pencereler kapalı kalır, çamaşır içeride kurur ve mutfak buharı dışarı çıkamaz. Yani duvar bir yandan dışarıdan, bir yandan içeriden nem alır.</p>

    <h2 id="kaynak">Önce Kaynağı Bulun: Rutubetin 4 Nedeni</h2>
    <p>Lekenin yeri ve biçimi çoğu zaman kaynağı ele verir.</p>
    <div class="table-wrap"><table>
      <caption>Lekeye bakarak rutubetin nedenini anlama</caption>
      <thead><tr><th scope="col">Ne görüyorsunuz?</th><th scope="col">Olası neden</th><th scope="col">İlk yapılacak</th></tr></thead>
      <tbody>
        <tr><th scope="row">Köşede, dolap arkasında, pencere çevresinde siyah noktalar</th><td>Yoğuşma: ılık ve nemli havanın soğuk duvarda suya dönüşmesi</td><td>Havalandırma, eşyayı duvardan ayırma</td></tr>
        <tr><th scope="row">Yağmurdan sonra büyüyen sarı ya da kahverengi leke</th><td>Dış cephe çatlağı, dam ya da balkon sızıntısı</td><td>Çatlağın ve yalıtımın dışarıdan onarılması</td></tr>
        <tr><th scope="row">Zeminden yukarı ilerleyen kabarma, beyaz tuz tozu</th><td>Zeminden yükselen nem</td><td>Çürük sıvanın sökülmesi, su yalıtımının incelenmesi</td></tr>
        <tr><th scope="row">Yağmurla ilgisi olmayan, hep ıslak kalan leke</th><td>Tesisat kaçağı</td><td>Boyadan önce tesisatçı kontrolü</td></tr>
      </tbody>
    </table></div>
    <p>Zeminden yükselen nem, <a href="/adana/yuregir-boya-badana">Yüreğir</a>'deki müstakil ve zemin kat evlerde öne çıkar. <a href="/adana/cukurova-boya-badana">Çukurova</a>'da göl tarafına bakan dairelerde pencere çevresindeki yoğuşmaya, <a href="/adana/seyhan-boya-badana">Seyhan</a>'ın eski binalarında ise cephe çatlaklarına ve üst üste atılmış boya katmanlarına bakmak gerekir.</p>

    <h2 id="folyo-testi">Evde Yapabileceğiniz Folyo Testi</h2>
    <p>Lekeye bakıp karar veremiyorsanız basit bir deneme yapın:</p>
    <ol>
      <li>Duvarın yüzeyini kurulayın.</li>
      <li>Yaklaşık 40×40 cm alüminyum folyoyu duvara düz yapıştırın, dört kenarını hava almayacak şekilde bantlayın.</li>
      <li>Bir iki gün bekleyip folyoyu sökün ve iki yüzüne de bakın.</li>
    </ol>
    <p><strong>Odaya bakan yüz ıslaksa</strong> sorun büyük olasılıkla içerideki nemdir. <strong>Duvara bakan yüz ıslaksa</strong> nem duvarın içinden geliyordur; bu durumda yalnızca havalandırma yetmez. Test kesin teşhis değildir ama ustaya ne soracağınızı bilmenizi sağlar.</p>

    <h2 id="adimlar">Rutubetli Duvar Boyama: 7 Adım</h2>
    <ol>
      <li><strong>Kaynağı giderin.</strong> Cephe çatlağı, dam, balkon ya da tesisat onarılmadan boyaya başlamayın.</li>
      <li><strong>Gevşek katmanı kazıyın.</strong> Kabaran boyayı ve elle ufalanan alçıyı sağlam yüzeye kadar alın. Lekenin sınırında durmayın, çevresini de yoklayın.</li>
      <li><strong>Küfü temizleyin.</strong> Küf önleyici solüsyonu etiketindeki süreye uyarak uygulayın. Eldiven ve maske takın, odayı havalandırın. Çamaşır suyunu tuz ruhu, sirke ya da başka bir temizleyiciyle asla karıştırmayın; zehirli gaz çıkar.</li>
      <li><strong>Duvarı kurutun.</strong> Koyu ıslak ton kaybolup renk eşitlenene kadar bekleyin. Kalın sıvada bu günler, bazen haftalar sürer.</li>
      <li><strong>Tamir edin.</strong> Nem alan bölgede alçı yerine çimento esaslı, neme dayanıklı tamir harcı tercih edilir. Kuru bölgelerde <a href="/hizmetler/alci-siva">saten alçıyla</a> yüzey düzeltilir.</li>
      <li><strong>İzolasyon astarı sürün.</strong> Astar lekenin geri kusmasını engeller ve boyanın tutunmasını sağlar. Kuruma süresi için ürünün etiketine uyun.</li>
      <li><strong>İki kat boya atın.</strong> Küf dirençli, su buharını geçirebilen iç cephe boyası seçin. İlk kat kurumadan ikinciye geçmeyin.</li>
    </ol>

    <h2 id="hatalar">Boyayı Yeniden Kabartan 5 Hata</h2>
    <ul>
      <li><strong>Lekenin üstünü kapatmak.</strong> Kazımadan atılan boya, altındaki gevşek katmanla birlikte dökülür.</li>
      <li><strong>Yağlı boyayla “hapsetmek”.</strong> Nem geçirmeyen film, duvarın içindeki suyu tutar; kabarma başka yerden çıkar.</li>
      <li><strong>Isıtıcıyla yüzeyi kurutup hemen boyamak.</strong> Yüzey kuru görünür, derinde nem kalır.</li>
      <li><strong>Dolabı duvara yapıştırmak.</strong> Arkada hava dolaşmazsa küf geri gelir. Dış duvarlarda 5–10 cm boşluk bırakın.</li>
      <li><strong>Yalnızca içeriyi onarmak.</strong> Su dışarıdan giriyorsa önce <a href="/hizmetler/boya-badana#dis-cephe-boyasi">dış cephe</a> çatlağı kapatılmalıdır.</li>
    </ul>

    <h2 id="ne-zaman">Kışın mı Boyatmalı, Yazı mı Beklemeli?</h2>
    <p>Sorun yoğuşmaysa kışın da çalışılabilir: yağışsız birkaç gün seçilir, oda havalandırılır, katlar arasında daha uzun beklenir. Su dışarıdan ya da zeminden geliyorsa iki aşama daha doğrudur. Kışın kaynak bulunur, küf temizlenir ve gevşek katman alınır. Dış cephe onarımı ve son kat boya ise duvar iyice kuruduğunda, havalar kuraklaşınca yapılır.</p>
    <p>Kışın yapılacak en değerli iş, yağmurdan hemen sonra lekenin fotoğrafını çekmektir. Yazın kaybolan iz, kaynağı bulmayı zorlaştırır.</p>

    <h2 id="maliyet">Rutubetli Duvar Boyama Maliyeti</h2>
    <p>Kazıma ve izolasyon astarını kapsayan rutubet hazırlığı için tahmini aralığımız metrekarede <strong>${rutubetFiyat}</strong> (${SITE.priceUpdated}). Sıva tamiri ve son kat boya ayrıca hesaplanır. Çoğu evde bütün daire değil, yalnızca etkilenen duvarlar bu hazırlığı gerektirir. Diğer kalemler için <a href="/fiyatlar#birim">birim fiyatlara</a> bakabilirsiniz; kesin rakam duvar görüldükten sonra yazılı verilir.</p>

    <h2 id="kesif">Duvarınıza Birlikte Bakalım</h2>
    <p>Lekenin bir yakından, bir de bütün duvarı gösteren uzaktan fotoğrafını WhatsApp'tan gönderin; yağmurdan sonra büyüyüp büyümediğini de yazın. Olası kaynağı ve tahmini aralığı söyleyelim. Seyhan, Çukurova, Yüreğir ve Sarıçam'da keşif ücretsizdir.</p>
    ${ctaButtons('Merhaba, duvarımda rutubet var. Fotoğraf göndererek fiyat almak istiyorum.')}`,
    faq: [
      ['Rutubetli duvara hangi boya sürülür?', 'Kuruyan ve izolasyon astarı sürülen duvara küf dirençli, su buharını geçirebilen iç cephe boyası uygundur. Boya tek başına çözüm değildir; nemin kaynağı giderilmemişse o da kabarır.'],
      ['Rutubetli duvar kaç günde kurur?', 'Kesin bir süre yoktur. Yüzeysel yoğuşmada birkaç gün yetebilir, kalın sıvaya işleyen nemde haftalar gerekebilir. Koyu ton kaybolup duvarın rengi eşitlenmeden astara geçilmemelidir.'],
      ['Küf lekesinin üzerine doğrudan boya atılır mı?', 'Hayır. Küf temizlenmeden atılan boyanın altında üremeye devam eder ve leke yeniden görünür. Önce gevşek katman kazınır, küf temizlenir ve yüzey kurutulur.'],
      ['Kiracıyım, rutubet masrafını kim öder?', 'Çatı, cephe ya da tesisat gibi yapıdan gelen nem ile kullanımdan kaynaklanan yoğuşma farklı değerlendirilir. Lekeyi tarihli fotoğraflarla ev sahibinize yazılı bildirin. Anlaşmazlık olursa sözleşmenizle birlikte bir avukata danışın.'],
    ],
  },
];

export const postPath = (p) => `/blog/${p.slug}`;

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
${pageHero({ h1: p.h1, lead: p.lead, waText: 'Merhaba, duvarımda rutubet var. Fiyat almak istiyorum.', crumbs, photo: p.photo, design: 'bolme', eyebrow: p.eyebrow, jump: p.jump })}
<div class="wrap yazi-bilgi"><p>Yayın tarihi: <time datetime="${p.date}">${p.dateText}</time> · ${p.read}</p></div>
${photoSections(p.content, { layout: 'yan', photos: p.photos })}
${faqBlock(p.faq, 'Rutubetli Duvar Hakkında Sorular')}
${quoteForm({ job: 'Boya' })}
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
