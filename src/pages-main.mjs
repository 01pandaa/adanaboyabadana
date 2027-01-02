import { SITE, SERVICES, DISTRICTS, FLAT_TYPES, UNIT_PRICES, CALC } from './site.mjs';
import { ctaButtons, faqBlock, quoteForm, relatedLinks, pageHero, serviceSchema, tl, waLink } from './layout.mjs';
import { photoSections, figure, img } from './photos.mjs';

const range = ([a, b]) => `${tl(a)} – ${tl(b)} TL`;

export const priceTable = (caption = 'Daire tipine göre tahmini fiyat aralıkları') => `
<div class="table-wrap">
<table>
  <caption>${caption} (${SITE.priceUpdated})</caption>
  <thead><tr><th scope="col">Daire tipi</th><th scope="col">Yaklaşık alan</th><th scope="col">Boya (duvar + tavan)</th><th scope="col">Saten alçı + boya</th><th scope="col">Süre</th></tr></thead>
  <tbody>
    ${FLAT_TYPES.map((f) => `<tr><th scope="row">${f.id}</th><td>${f.m2}</td><td>${range(f.boya)}</td><td>${range([f.boya[0] + f.alci[0], f.boya[1] + f.alci[1]])}</td><td>${f.gun}</td></tr>`).join('\n    ')}
  </tbody>
</table>
</div>
<p class="fineprint">Aralıklar boş daire, tek renk ve standart su bazlı silikonlu boya içindir; malzeme ve işçilik dahildir. Duvarların durumu, eşya, renk değişimi ve boya markası fiyatı değiştirir. Kesin rakam ücretsiz keşiften sonra yazılı teklifle verilir.</p>`;

/* ---------- Önce / sonra vaka blokları ---------- */
export const CASES = [
  { id: 1, title: 'Kiracı çıkışı 2+1: sararmış duvarlardan temiz beyaza', where: 'Tipik iş örneği · apartman dairesi', before: 'Sigara ve yağ kaynaklı sararma, çivi delikleri, priz çevrelerinde el izleri.', done: 'Delikler macunlandı, lekeli bölgelere leke örtücü astar atıldı, tavan badanası ve iki kat silinebilir boya uygulandı.', result: 'Boş dairede 2 iş günü. Ev sahibi daireyi boyadan bir gün sonra yeni kiracıya gösterebildi.' },
  { id: 2, title: 'Kuzey cepheli odada rutubet ve küf', where: 'Tipik iş örneği · zemin kat', before: 'Pencere altı ve köşelerde kabaran boya, siyah küf lekeleri, nem kokusu.', done: 'Kabaran katman kazındı, yüzey küf önleyici solüsyonla temizlendi, izolasyon astarı ve küf dirençli boya uygulandı.', result: 'Nemin kaynağı (dış cephe çatlağı) müşteriye raporlandı; kaynak çözülmeden yalnızca boya yapılması önerilmedi.' },
  { id: 3, title: 'Dalgalı duvarlara saten alçı ve boya', where: 'Tipik iş örneği · 3+1 daire', before: 'Eski tamir izleri, tavan–duvar birleşiminde kılcal çatlaklar, ışıkta belli olan dalgalar.', done: 'Çatlaklar file bantla güçlendirildi, iki kat saten alçı çekilip zımparalandı, astar ve iki kat boya atıldı.', result: 'Alçının kuruması beklendiği için 4 iş günü. Yan ışıkta bile pürüzsüz, mat bir yüzey.' },
];

export const caseBlocks = () => `
<div class="cases">
${CASES.map((c) => `
  <article class="case card">
    <div class="ba" style="--p:50%">
      <img src="/assets/img/vaka-${c.id}-sonra.svg" alt="${c.title} — sonrası (temsili görsel)" width="800" height="500" loading="lazy" decoding="async">
      <img class="ba-before" src="/assets/img/vaka-${c.id}-once.svg" alt="${c.title} — öncesi (temsili görsel)" width="800" height="500" loading="lazy" decoding="async">
      <span class="ba-tag ba-tag-l">Önce</span><span class="ba-tag ba-tag-r">Sonra</span>
      <input type="range" min="0" max="100" value="50" aria-label="Önce ve sonra görünümünü karşılaştır">
    </div>
    <div class="case-body">
      <p class="eyebrow">${c.where}</p>
      <h3>${c.title}</h3>
      <dl>
        <dt>Durum</dt><dd>${c.before}</dd>
        <dt>Yapılan</dt><dd>${c.done}</dd>
        <dt>Sonuç</dt><dd>${c.result}</dd>
      </dl>
    </div>
  </article>`).join('')}
</div>
<p class="fineprint">Görseller temsilidir; bloklar Adana'da en sık karşılaşılan iş tiplerini anlatır.</p>`;

/* ---------- ANA SAYFA ---------- */
const HOME_FAQ = [
  ['Adana\'da boya badana fiyatları neye göre belirlenir?', 'Fiyatı dört şey belirler: boyanacak yüzeyin metrekaresi, duvarların durumu (çatlak, rutubet, eski boya kabarması), seçilen boyanın kalitesi ve evin eşyalı olup olmaması. Bu yüzden telefonda aralık veriyor, kesin rakamı ücretsiz keşiften sonra yazılı teklifle bildiriyoruz.'],
  ['Keşif gerçekten ücretsiz mi, hangi bölgelere geliyorsunuz?', 'Evet. Seyhan, Çukurova, Yüreğir ve Sarıçam başta olmak üzere Adana merkezde keşif ücretsizdir ve teklifi kabul etme zorunluluğunuz yoktur. Merkez dışındaki ilçeler için önce fotoğraf üzerinden tahmini aralık paylaşıyoruz.'],
  ['2+1 bir daire kaç günde boyanır?', 'Boş ve duvarları sağlam bir 2+1 dairede boya genellikle 2–3 iş günü sürer. Eşyalı evde, saten alçı ya da sıva tamiri gereken durumlarda alçının kuruma süresi nedeniyle iş 4–5 güne çıkabilir.'],
  ['Neden piyasadan daha uygun fiyat verebiliyorsunuz?', 'Aracı ve bayi komisyonu olmadan doğrudan çalışıyoruz, malzemeyi ihtiyaç kadar alıyoruz ve işi gereksiz kalemlerle şişirmiyoruz. Uygun fiyat, kat sayısından ya da hazırlıktan kısarak değil; planlı çalışıp boşa giden malzeme ve zamanı azaltarak sağlanır.'],
  ['Malzemeyi kendim alabilir miyim?', 'Alabilirsiniz. Keşifte gereken boya, astar ve alçı miktarını yazılı veriyoruz; malzemeyi siz alırsanız teklif yalnızca işçilik üzerinden hazırlanır. İsterseniz biz de faturasıyla birlikte temin ederiz.'],
];

export function homePage() {
  const body = `
<section class="hero">
  <div class="wrap hero-grid">
    <div>
      <p class="eyebrow">Seyhan · Çukurova · Yüreğir · Sarıçam</p>
      <h1>Adana Boya Badana: Uygun Fiyat, Ücretsiz Keşif, Temiz Teslim</h1>
      <p class="lead">İç ve dış cephe boya, badana, saten alçı, sıva ve tadilat işlerinde Adana merkeze aynı hafta içinde keşif. Metrekare ve daire tipine göre şeffaf tahmini aralık; duvarı gördükten sonra kalem kalem yazılı teklif.</p>
      ${ctaButtons()}
      <ul class="hero-points">
        <li><strong>Ücretsiz keşif</strong> Adana merkezde, bağlayıcı değil</li>
        <li><strong>Yazılı teklif</strong> malzeme, işçilik ve süre ayrı ayrı</li>
        <li><strong>Eşyalı evde koruma</strong> örtme, bantlama, iş sonu temizlik</li>
      </ul>
    </div>
    <aside class="card hero-card" aria-label="Tahmini başlangıç fiyatları">
      <p class="eyebrow">Tahmini aralıklar · ${SITE.priceUpdated}</p>
      <ul class="price-list">
        ${FLAT_TYPES.map((f) => `<li><span>${f.id} daire boyası</span><strong>${range(f.boya)}</strong></li>`).join('')}
      </ul>
      <p class="fineprint">Boş daire, duvar + tavan, malzeme dahil. <a href="/fiyatlar">Hesaplayıcıyı açın →</a></p>
      <div class="swatches" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
    </aside>
  </div>
</section>

<section class="section" id="hizmetler" aria-labelledby="hizmetler-baslik">
  <div class="wrap">
    <h2 id="hizmetler-baslik">Adana'da Verdiğimiz Hizmetler</h2>
    <p class="section-lead">Boyadan önce duvarı hazırlayan alçı ve sıva işlerini, boyadan sonra kalan küçük onarımları aynı ekip yapar; ayrı ayrı usta aramazsınız.</p>
    <div class="cards-3">
      <article class="card service">
        <div class="service-foto">${img('ic-cephe-boya')}</div>
        <h3><a href="/hizmetler/boya-badana">Boya &amp; Badana İşleri</a></h3>
        <p>Silinebilir iç cephe boyası, tavan badanası, dış cephe boyası ve rutubetli duvarlar için kazıma, izolasyon astarı ve küf önleyici uygulama.</p>
        <a class="more" href="/hizmetler/boya-badana">Boya badana detayları</a>
      </article>
      <article class="card service">
        <div class="service-foto">${img('saten-alci')}</div>
        <h3><a href="/hizmetler/alci-siva">Alçı &amp; Sıva İşleri</a></h3>
        <p>Saten alçı, kara sıva tamiri, çatlak onarımı, kartonpiyer ve derz dolgusu. Boyanın düzgün durması için önce yüzeyi düzeltiriz.</p>
        <a class="more" href="/hizmetler/alci-siva">Alçı sıva detayları</a>
      </article>
      <article class="card service">
        <div class="service-foto">${img('tadilat')}</div>
        <h3><a href="/hizmetler/tadilat">Tadilat &amp; Küçük Onarım</a></h3>
        <p>Boya öncesi ve sonrası kırık-dökük tamiri, süpürgelik, silikon, kapı-pervaz boyası; komple ya da kısmi tadilat planlaması.</p>
        <a class="more" href="/hizmetler/tadilat">Tadilat detayları</a>
      </article>
    </div>
  </div>
</section>

<section class="section alt" aria-labelledby="uygun-baslik">
  <div class="wrap two-col">
    <div>
      <h2 id="uygun-baslik">Fiyat Neden Daha Uygun?</h2>
      <p>Adana'da aynı daire için alınan teklifler arasında ciddi farklar çıkabiliyor. Farkın büyük kısmı işçilikten değil; araya giren komisyondan, fazladan yazılan malzemeden ve plansız çalışmadan gelir. Biz maliyeti üç yerde düşürüyoruz:</p>
      <ul class="ticks">
        <li><strong>Aracısız çalışma.</strong> İşi alan da yapan da aynı ekip; komisyon payı fiyata eklenmez.</li>
        <li><strong>Ölçüye göre malzeme.</strong> Keşifte duvar metrekaresi çıkarılır, boya ve alçı ihtiyaç kadar alınır; artan kova sizin cebinizden çıkmaz.</li>
        <li><strong>Doğru sıralama.</strong> Alçı, astar ve boya kuruma sürelerine göre planlanır; ekip boş beklemez, iş uzamaz.</li>
      </ul>
      <p>Uygun fiyat için kat sayısından ya da astardan kısmıyoruz. “Kesin sabit fiyat” sözü de vermiyoruz: duvarı görmeden verilen rakam ya işin ortasında artar ya da işçilikten çalınarak tutturulur. Bunun yerine <a href="/fiyatlar">şeffaf bir aralık</a> paylaşıyor, keşiften sonra yazılı ve kalem kalem netleştiriyoruz.</p>
    </div>
    <div class="card note">
      <h3>Teklifte neler yazar?</h3>
      <ul class="plain">
        <li>Boyanacak duvar ve tavan metrekaresi</li>
        <li>Kullanılacak boya, astar ve alçının markası ve miktarı</li>
        <li>Hazırlık işleri: macun, zımpara, çatlak, rutubet</li>
        <li>İşçilik bedeli ve tahmini iş günü</li>
        <li>Teklife dahil olmayan kalemler</li>
      </ul>
    </div>
  </div>
</section>

<section class="section" id="surec" aria-labelledby="surec-baslik">
  <div class="wrap">
    <h2 id="surec-baslik">3 Adımda Süreç: Keşif → Teklif → Uygulama</h2>
    <ol class="steps">
      <li><span class="step-no">1</span><h3>Ücretsiz Keşif</h3><p>Arayın ya da WhatsApp'tan yazın; Adana merkezde size uyan gün ve saatte geliriz. Duvarları, tavanı, rutubet ve çatlakları yerinde kontrol eder, ölçü alırız. Vaktiniz yoksa fotoğraf ve video ile ön değerlendirme yaparız.</p></li>
      <li><span class="step-no">2</span><h3>Yazılı Teklif</h3><p>Malzeme, işçilik, hazırlık işleri ve süre ayrı ayrı yazılır. Ekonomik ve üst segment boya seçeneklerini yan yana görürsünüz; bütçenize göre hangi kalemden tasarruf edilebileceğini açıkça söyleriz.</p></li>
      <li><span class="step-no">3</span><h3>Uygulama ve Teslim</h3><p>Eşyalar örtülür, priz ve pervazlar bantlanır. Tamir, astar ve boya sırasıyla uygulanır. İş bitince bantlar sökülür, zemin temizlenir ve gün ışığında birlikte kontrol edip teslim ederiz.</p></li>
    </ol>
  </div>
</section>

<section class="section alt" id="fiyat-tablosu" aria-labelledby="fiyat-baslik">
  <div class="wrap">
    <h2 id="fiyat-baslik">Adana Boya Badana Fiyat Bilgilendirme Tablosu</h2>
    <p class="section-lead">Aşağıdaki rakamlar bütçe yapabilmeniz için paylaşılan tahmini aralıklardır. Kendi daireniz için <a href="/fiyatlar#hesaplayici">fiyat hesaplayıcıyı</a> kullanabilir ya da doğrudan keşif isteyebilirsiniz.</p>
    ${priceTable()}
    <p><a class="more" href="/fiyatlar">Metrekare birim fiyatları ve maliyet düşüren ipuçları</a></p>
  </div>
</section>

<section class="section" id="once-sonra" aria-labelledby="vaka-baslik">
  <div class="wrap">
    <h2 id="vaka-baslik">Önce / Sonra: Adana'da En Sık Yaptığımız İşler</h2>
    <p class="section-lead">Sürgüyü kaydırarak karşılaştırın. Her blok, durumun ne olduğunu, ne yapıldığını ve işin ne kadar sürdüğünü anlatır.</p>
    ${caseBlocks()}
  </div>
</section>

<section class="section alt" id="bolgeler" aria-labelledby="bolge-baslik">
  <div class="wrap">
    <h2 id="bolge-baslik">Adana Merkez Hizmet Bölgeleri</h2>
    <p class="section-lead">Önceliğimiz dört merkez ilçe. Her ilçenin yapı stoğu farklı olduğu için işin kapsamı da değişir; ayrıntıları ilçe sayfalarında bulabilirsiniz.</p>
    <div class="cards-4">
      <article class="card"><h3><a href="/adana/seyhan-boya-badana">Seyhan Boya Badana</a></h3><p>Reşatbey, Kurtuluş, Cemalpaşa, Gazipaşa, Yeşilyurt, Gürselpaşa… Eski binalarda alçı tamiri ve tavan badanası ağırlıklı.</p></article>
      <article class="card"><h3><a href="/adana/cukurova-boya-badana">Çukurova Boya Badana</a></h3><p>Güzelyalı, Toros, Yurt, Belediye Evleri, Mahfesığmaz… Site daireleri, silinebilir boya ve renk yenileme.</p></article>
      <article class="card"><h3><a href="/adana/yuregir-boya-badana">Yüreğir Boya Badana</a></h3><p>Cumhuriyet, Kışla, Yavuzlar, Sinanpaşa, Atakent… Müstakil evlerde rutubet hazırlığı ve ekonomik badana.</p></article>
      <article class="card"><h3><a href="/adana/saricam-boya-badana">Sarıçam Boya Badana</a></h3><p>Orhangazi, Yıldırım Beyazıt, Mehmet Akif Ersoy, Gültepe… Yeni daire, villa ve dış cephe işleri.</p></article>
    </div>
  </div>
</section>

${faqBlock(HOME_FAQ, 'Adana Boya Badana Hakkında Sık Sorulanlar')}
<div class="wrap narrow"><p><a class="more" href="/sss">Tüm soruları görün: kuruma süresi, eşyalı evde boya, alçı çatlakları</a></p></div>

${quoteForm()}
`;
  return {
    path: '/', file: 'index.html',
    title: 'Adana Boya Badana | Uygun Fiyat, Ücretsiz Keşif – 0545 194 40 26',
    desc: 'Adana merkezde uygun fiyatlı boya badana, saten alçı, sıva ve tadilat. Seyhan, Çukurova, Yüreğir, Sarıçam\'da ücretsiz keşif ve yazılı teklif. Hemen arayın.',
    body, faq: HOME_FAQ,
    schemas: [{ '@context': 'https://schema.org', '@type': 'WebSite', '@id': SITE.url + '/#website', url: SITE.url + '/', name: SITE.name, inLanguage: 'tr-TR', publisher: { '@id': SITE.url + '/#isletme' } }],
  };
}

/* ---------- HİZMET SAYFALARI ---------- */
const svc = (slug) => SERVICES.find((s) => s.slug === slug);

export function boyaBadanaPage() {
  const s = svc('boya-badana');
  const crumbs = [{ name: 'Ana Sayfa', path: '/' }, { name: 'Boya & Badana', path: s.path }];
  const faq = [
    ['Silinebilir boya ile normal plastik boya arasındaki fark nedir?', 'Silinebilir (silikonlu ya da tam silinebilir) boyalar daha sıkı bir film oluşturur; lekeler nemli bezle alınır ve renk daha geç solar. Plastik boya daha ekonomiktir ama silindiğinde iz bırakabilir. Çocuk odası, koridor ve mutfak için silinebilir boya; az kullanılan odalar ve tavanlar için ekonomik seçenekler yeterlidir.'],
    ['Tavanlar da boyanmalı mı?', 'Duvarlar yenilenince sararmış tavan hemen belli olur. Tavan badanası toplam maliyete yaklaşık yüzde 10–15 ekler; duvarla aynı anda yaptırmak, sonradan ayrıca yaptırmaktan hem ucuz hem temizdir.'],
    ['Rutubetli duvar doğrudan boyanır mı?', 'Hayır. Nemli ve küflü yüzeye atılan boya birkaç ay içinde kabarır. Önce kabaran katman kazınır, küf temizlenir, yüzey kurutulur ve izolasyon astarı uygulanır. Nem dışarıdan ya da tesisattan geliyorsa kaynağı çözülmeden kalıcı sonuç alınmaz; keşifte bunu açıkça söyleriz.'],
    ['Boya kokusu ne kadar sürer?', 'Su bazlı iç cephe boyalarında koku azdır ve iyi havalandırılan bir evde 1–2 günde büyük ölçüde kaybolur. Kapı ve pervazlarda kullanılan solvent bazlı yağlı boyaların kokusu daha uzun sürer; istenirse su bazlı alternatifleri kullanıyoruz.'],
    ['Dış cephe boyası yapıyor musunuz?', 'Evet. Müstakil ev, villa, apartman ve işyeri dış cephelerinde çatlak tamiri, astar ve dış cephe boyası uyguluyoruz. İskele ya da platform ihtiyacı binaya göre değiştiği için dış cephe fiyatı yalnızca keşifle verilir.'],
  ];
  const body = `
${pageHero({ h1: 'Adana Boya Badana İşleri: İç Cephe, Tavan ve Dış Cephe', lead: 'Silinebilir iç cephe boyası, tavan badanası, rutubet hazırlığı ve dış cephe boyası. Adana merkezde ücretsiz keşif, metrekareye göre şeffaf fiyat aralığı.', waText: 'Merhaba, Adana\'da boya badana için fiyat almak istiyorum.', crumbs, photo: 'ic-cephe-boya', design: 'tam', eyebrow: 'İç cephe · Tavan · Dış cephe', jump: [['boyadan-once-yuzey-hazirligi', 'Yüzey hazırlığı'], ['silinebilir-ic-cephe-boyasi', 'İç cephe'], ['tavan-badanasi', 'Tavan'], ['nem-ve-rutubet-hazirligi', 'Rutubet'], ['dis-cephe-boyasi', 'Dış cephe'], ['fiyat-nasil-hesaplanir', 'Fiyat'], ['sss', 'Sorular']] })}

${photoSections(`
    <h2>Boyadan Önce: Yüzey Hazırlığı</h2>
    <p>Boyanın ömrünü boya markası değil, altındaki hazırlık belirler. Keşifte duvarlara elle ve yan ışıkla bakar, hangi hazırlığın gerektiğini teklifte tek tek yazarız:</p>
    <ul>
      <li><strong>Çivi delikleri ve küçük kırıklar</strong> macunla doldurulur, zımparalanır.</li>
      <li><strong>Kabaran, pul pul dökülen eski boya</strong> kazınır; üzerine boya atılmaz.</li>
      <li><strong>Kılcal çatlaklar</strong> açılıp akrilik macun ya da file bantla onarılır. Yaygın çatlak ve dalgalı yüzeyde <a href="/hizmetler/alci-siva">saten alçı</a> öneririz.</li>
      <li><strong>Leke, is ve sigara sarısı</strong> olan duvarlara leke örtücü astar atılır; yoksa leke yeni boyadan geri kusar.</li>
      <li><strong>Yeni alçı ya da çıplak sıva</strong> mutlaka astarlanır; astarsız yüzey boyayı emer, renk dalgalanır.</li>
    </ul>

    <h2>Silinebilir İç Cephe Boyası</h2>
    <p>Standart uygulamamız astar üzerine iki kat su bazlı silikonlu boyadır. Koyu renkten açık renge dönüşte ya da canlı renklerde üçüncü kat gerekebilir; bunu keşifte söyler, teklife ayrıca yazarız. Mat boya duvar kusurlarını gizler, yarı mat ve ipek mat boyalar daha kolay silinir. Mutfak ve banyoda nem ve buhara dayanıklı boyalar kullanılır.</p>
    <p>Renk seçiminde kartelaya güvenmek yerine, seçtiğiniz rengi duvarda küçük bir alana deneme olarak sürmeyi tercih ediyoruz. Adana'nın güçlü gün ışığında renkler kartelada göründüğünden daha açık durur.</p>

    <h2>Tavan Badanası</h2>
    <p>Tavanlarda ışığı dağıtan, tam mat tavan boyası kullanılır. Eski kireç badanalı tavanlarda yeni boya tutunmayabilir; bu durumda gevşek katman kazınır ve bağlayıcı astar atılır. Su lekesi olan tavanlarda önce sızıntının durduğundan emin olunur, sonra leke örtücü astar uygulanır.</p>

    <h2>Nem ve Rutubet Hazırlığı</h2>
    <p>Adana'da kışın yağışlı haftalarda kuzeye bakan odalarda, zemin katlarda ve banyo komşusu duvarlarda rutubet sık görülür. Uyguladığımız sıra şöyle:</p>
    <ol>
      <li>Kabarmış boya ve çürümüş alçı sağlam zemine kadar kazınır.</li>
      <li>Küflü yüzey küf önleyici solüsyonla temizlenir ve kurumaya bırakılır.</li>
      <li>Gerekiyorsa sıva ya da alçı tamiri yapılır.</li>
      <li>İzolasyon astarı ve küf dirençli boya uygulanır.</li>
    </ol>
    <p>Nemin kaynağı çatı, dış cephe çatlağı ya da tesisat kaçağıysa bunu size bildiririz. Kaynak çözülmeden yapılan boya geçici bir makyajdır; paranızın boşa gitmesini istemeyiz. Kaynağı evde nasıl anlayacağınızı <a href="/blog/rutubetli-duvar-nasil-boyanir">rutubetli duvar boyama rehberimizde</a> anlattık.</p>

    <h2>Dış Cephe Boyası</h2>
    <p>Dış cephede güneş, yağmur ve sıcaklık farkı boyayı iç mekâna göre çok daha hızlı yıpratır. Çatlaklar onarılır, tozuyan yüzeye dış cephe astarı atılır, üzerine iki kat silikonlu ya da akrilik dış cephe boyası uygulanır. Yaz aylarında cephe öğle güneşinde boyanmaz; boya çok hızlı kuruyup tutunamaz. Bu yüzden sabah erken ve ikindi saatlerinde çalışırız. Uygulama sırası, iskele ve apartman kararı için <a href="/hizmetler/dis-cephe-boyama">dış cephe boyama</a> sayfamıza, işyerleri için <a href="/hizmetler/ofis-dukkan-boyama">ofis ve dükkân boyama</a> sayfamıza bakabilirsiniz.</p>

    <h2>Fiyat Nasıl Hesaplanır?</h2>
    <p>Boya fiyatı zemin metrekaresine değil, boyanacak duvar ve tavan yüzeyine göre hesaplanır. Kabaca, bir dairenin duvar yüzeyi zemin alanının 2,5–3 katıdır. Daire tipine göre tahmini aralıklar:</p>
    ${priceTable('Boya badana tahmini fiyatları')}
    <p>Kendi daireniz için <a href="/fiyatlar#hesaplayici">hesaplayıcıyı</a> deneyin ya da <a href="/#teklif">ücretsiz keşif</a> isteyin.</p>
`, { layout: 'zigzag', photos: {
  'Boyadan Önce: Yüzey Hazırlığı': ['macun-yuzey', 'Çivi delikleri ve kırıklar boyadan önce macunlanır.'],
  'Silinebilir İç Cephe Boyası': ['renk-secimi', 'Seçilen renkler önce duvarda küçük alanlarda denenir.'],
  'Tavan Badanası': ['tavan-badana', 'Tavan, eşyalar örtüldükten sonra mat boyayla yenilenir.'],
  'Nem ve Rutubet Hazırlığı': ['rutubet-kazima', 'Kabaran katman sağlam zemine kadar kazınır.'],
  'Dış Cephe Boyası': ['dis-cephe-boya', 'Dış cephede çatlak tamiri, astar ve iki kat boya.'],
} })}
${faqBlock(faq, 'Boya Badana Hakkında Sorular')}
${quoteForm({ job: 'Boya' })}
${relatedLinks(s.path)}`;
  return {
    path: s.path, file: 'hizmetler/boya-badana.html',
    title: 'Adana Boya Badana İşleri | İç Cephe, Tavan, Dış Cephe Boyası',
    desc: 'Adana\'da silinebilir iç cephe boyası, tavan badanası, rutubet hazırlığı ve dış cephe boyası. Uygun fiyat aralıkları, ücretsiz keşif: 0545 194 40 26.',
    theme: 'boya', ogPhoto: 'ic-cephe-boya',
    body, crumbs, faq,
    schemas: [serviceSchema({ name: 'Boya ve Badana İşleri', description: 'Adana\'da iç cephe boyası, tavan badanası, rutubet hazırlığı ve dış cephe boyası.', path: s.path })],
  };
}

export function alciSivaPage() {
  const s = svc('alci-siva');
  const crumbs = [{ name: 'Ana Sayfa', path: '/' }, { name: 'Alçı & Sıva', path: s.path }];
  const faq = [
    ['Saten alçı şart mı, sadece boya yetmez mi?', 'Duvarlarınız düzgünse ve yalnızca birkaç çivi deliği varsa macun ve boya yeterlidir. Dalgalı, eski tamir izleri belli olan ya da yaygın kılcal çatlaklı duvarlarda ise boya kusurları gizlemez, hatta daha belirgin yapar. Bu durumda saten alçı öneririz; gerekmiyorsa önermeyiz.'],
    ['Saten alçı kaç günde kurur, üzerine ne zaman boya atılır?', 'İnce çekilen saten alçı normal koşullarda 24–48 saatte kurur. Adana\'da nemli günlerde ve kapalı, havalandırılmayan odalarda bu süre uzar. Alçı tamamen kuruyup rengi eşit biçimde açılmadan astar ve boyaya geçilmez.'],
    ['Alçıdaki çatlaklar neden tekrar çıkar?', 'Çatlak sadece üstten macunlanırsa bina hareketiyle aynı yerden yeniden açılır. Kalıcı onarım için çatlak V şeklinde açılır, doldurulur ve üzerine file bant yapıştırılarak alçı çekilir. Yapısal, genişleyen çatlaklarda ise önce bir inşaat mühendisine danışmanızı öneririz.'],
    ['Kara sıva tamiri ile saten alçı arasındaki fark nedir?', 'Kara sıva, tuğlanın üzerindeki kalın ve kaba katmandır; dökülmüş, boşalmış ya da tesisat için kırılmış bölgelerde yenilenir. Saten alçı ise bu sıvanın üzerine çekilen ince, pürüzsüz son kattır. Sıva tamiri yapılan yere mutlaka üzerine alçı ve astar gerekir.'],
    ['Alçı işi evde çok toz yapar mı?', 'Zımpara aşaması toz çıkarır. Eşyalar ve zemin naylonla kapatılır, kapı araları bantlanır ve iş sonunda kaba temizlik yapılır. Eşyalı evlerde oda oda ilerleyerek yaşam alanını açık tutmaya çalışırız.'],
  ];
  const body = `
${pageHero({ h1: 'Adana Alçı ve Sıva İşleri: Saten Alçı, Çatlak ve Yüzey Düzeltme', lead: 'Saten alçı, kara sıva tamiri, çatlak onarımı, kartonpiyer ve derz dolgusu. Boyanın pürüzsüz durması için önce duvarı düzeltiyoruz.', waText: 'Merhaba, Adana\'da alçı / sıva işi için fiyat almak istiyorum.', crumbs, photo: 'saten-alci', design: 'bolme', eyebrow: 'Saten alçı · Kara sıva · Kartonpiyer', jump: [['saten-alci-uygulamasi', 'Saten alçı'], ['kara-siva-tamiri', 'Kara sıva'], ['catlak-onarimi', 'Çatlak onarımı'], ['kartonpiyer-ve-derz-isleri', 'Kartonpiyer'], ['alci-ve-siva-fiyatlari', 'Fiyat'], ['sss', 'Sorular']] })}

${photoSections(`
    <h2>Saten Alçı Uygulaması</h2>
    <p>Saten alçı, duvar ve tavandaki küçük dalgaları, tamir izlerini ve gözenekleri kapatarak boyaya pürüzsüz bir zemin hazırlar. Uygulama iki kat çekilir, kuruduktan sonra zımparalanır ve tozu alınır. Üzerine astar atılmadan boyaya geçilmez; alçı boyayı emer ve renk dalgalı görünür.</p>
    <p>Saten alçıya en çok şu durumlarda ihtiyaç olur: yeni teslim alınan ve müteahhit boyası zayıf kalan dairelerde, eski binalarda üst üste yapılmış tamirlerin iz bıraktığı duvarlarda ve spot ya da LED aydınlatmanın yan ışıkla her kusuru ortaya çıkardığı salonlarda.</p>

    <h2>Kara Sıva Tamiri</h2>
    <p>Elle vurulduğunda boş ses veren, kabaran ya da dökülen sıva, üzerine ne atılırsa atılsın tutmaz. Gevşek sıva sağlam yüzeye kadar kırılır, yüzey ıslatılır ve yeniden sıvanır. Tesisat ya da elektrik için açılan kanallar da aynı şekilde kapatılır. Sıvanın kalınlığına göre kuruması birkaç gün sürebilir; üzerine alçı ve boya bu süreden sonra yapılır.</p>

    <h2>Çatlak Onarımı</h2>
    <p>Kılcal çatlaklar çoğunlukla sıva ve alçının zamanla çekmesinden, kapı ve pencere köşelerindeki çatlaklar ise bina hareketinden kaynaklanır. Onarımda çatlak açılır, esnek dolgu ile kapatılır, üzerine file bant ve alçı uygulanır. Duvar ile tavanın birleştiği köşelerdeki çatlaklarda esnek akrilik mastik ya da kartonpiyer çözüm olur.</p>

    <h2>Kartonpiyer ve Derz İşleri</h2>
    <p>Kartonpiyer, tavan–duvar birleşimindeki eğrilikleri ve çatlakları gizler, odaya bitmiş bir görünüm verir. Montajdan sonra ek yerleri ve duvarla arasındaki boşluklar derz dolgusuyla kapatılır, zımparalanır ve tavanla birlikte boyanır. Eski kartonpiyerlerde açılan ek yerlerini de yeniden derzleyip boyuyoruz.</p>

    <h2>Adana İkliminde Alçı: Nelere Dikkat Edilir?</h2>
    <p>Adana'da yazın yüksek sıcaklık ve nem, kışın ise yağışlı dönemler alçının kurumasını etkiler. Yazın alçı yüzeyde çabuk çeker ama derinde nem kalabilir; acele edilip boya atılırsa haftalar sonra kabarma görülür. Bu yüzden kalın tamirlerde bekleme süresini kısaltmıyor, odaları havalandırarak kurutuyoruz. Rutubetli duvarlarda alçı yerine neme dayanıklı çimento esaslı tamir harcı kullanmak daha doğrudur.</p>

    <h2>Alçı ve Sıva Fiyatları</h2>
    <p>Saten alçı metrekare üzerinden, lokal sıva ve çatlak tamirleri ise işin büyüklüğüne göre fiyatlandırılır. Tahmini birim fiyatlar için <a href="/fiyatlar#birim">fiyatlar sayfasına</a> bakabilirsiniz. Alçı ve boyayı birlikte yaptırmak, ayrı ekiplerle çalışmaya göre hem süreyi hem toplam maliyeti düşürür.</p>
    ${priceTable('Saten alçı + boya tahmini fiyatları')}
    <p>Alçıdan sonra yapılacak <a href="/hizmetler/boya-badana">boya badana</a> ve gerekiyorsa <a href="/hizmetler/tadilat">küçük tadilat işleri</a> aynı teklifte planlanır. Duvarlarınızın neye ihtiyacı olduğunu öğrenmek için <a href="/#teklif">ücretsiz keşif</a> isteyin.</p>
`, { layout: 'cards', photos: {
  'Kara Sıva Tamiri': ['kara-siva', 'Yenilenen sıva mastarla düzeltilir.'],
  'Çatlak Onarımı': ['catlak-file-bant', 'Çatlağın üzeri file bant ve alçıyla güçlendirilir.'],
  'Kartonpiyer ve Derz İşleri': ['kartonpiyer', 'Kartonpiyer tavan birleşimindeki eğriliği gizler.'],
} })}
${faqBlock(faq, 'Alçı ve Sıva Hakkında Sorular')}
${quoteForm({ job: 'Alçı' })}
${relatedLinks(s.path)}`;
  return {
    path: s.path, file: 'hizmetler/alci-siva.html',
    title: 'Adana Alçı ve Sıva İşleri | Saten Alçı, Çatlak, Kartonpiyer',
    desc: 'Adana\'da saten alçı, kara sıva tamiri, çatlak onarımı, kartonpiyer ve derz işleri. Boya öncesi pürüzsüz yüzey, uygun fiyat, ücretsiz keşif.',
    theme: 'alci', ogPhoto: 'saten-alci',
    body, crumbs, faq,
    schemas: [serviceSchema({ name: 'Alçı ve Sıva İşleri', description: 'Adana\'da saten alçı, kara sıva tamiri, çatlak onarımı, kartonpiyer ve derz dolgusu.', path: s.path })],
  };
}

export function tadilatPage() {
  const s = svc('tadilat');
  const crumbs = [{ name: 'Ana Sayfa', path: '/' }, { name: 'Tadilat & Onarım', path: s.path }];
  const faq = [
    ['Sadece küçük bir onarım için de geliyor musunuz?', 'Evet, ancak tek başına çok küçük işlerde yol ve zaman maliyeti nedeniyle asgari bir iş bedeli uygulanır. Küçük onarımları boya ya da alçı işiyle birlikte yaptırırsanız çoğu zaman teklife cüzi bir farkla eklenir.'],
    ['Tadilatta işlerin sırası nasıl olmalı?', 'Önce kırım ve tesisat, sonra sıva ve alçı, ardından zemin ve seramik, en son boya yapılır. Boya en sona bırakılır çünkü diğer bütün işler duvara zarar verebilir. Sırayı keşifte sizinle birlikte planlarız.'],
    ['Komple tadilat yapıyor musunuz?', 'Boya, alçı, sıva ve bunlara bağlı onarımları kendi ekibimizle yapıyoruz. Tesisat, elektrik, seramik ya da mobilya gibi uzmanlık isteyen kalemlerde, ihtiyaca göre işin sırasını planlar ve ilgili ustalarla koordinasyonu sağlarız; hangi işi kimin yapacağı teklifte açıkça yazar.'],
    ['Evden çıkarken ev sahibine teslim için hangi işler yapılmalı?', 'Genellikle çivi ve dübel deliklerinin kapatılması, lekeli duvarların boyanması, sökülen aksesuarların izlerinin onarılması yeterlidir. Kira sözleşmenizdeki şartlara göre yalnızca gereken yerleri yaparak maliyeti düşürebiliriz.'],
  ];
  const body = `
${pageHero({ h1: 'Adana Tadilat ve Küçük Onarım İşleri', lead: 'Boya öncesi ve sonrası onarımlar, kısmi ya da komple tadilat planlaması. Tek ekip, tek teklif, belirli bir takvim.', waText: 'Merhaba, Adana\'da tadilat / onarım işi için fiyat almak istiyorum.', crumbs, photo: 'tadilat', design: 'kart', eyebrow: 'Tek ekip · Tek teklif', jump: [['boya-oncesi-onarimlar', 'Boya öncesi'], ['boya-sonrasi-tamamlayici-isler', 'Boya sonrası'], ['kismi-tadilat', 'Kısmi tadilat'], ['komple-tadilat-planlamasi', 'Komple tadilat'], ['tadilat-fiyati-nasil-belirlenir', 'Fiyat'], ['sss', 'Sorular']] })}

${photoSections(`
    <h2>Boya Öncesi Onarımlar</h2>
    <p>Boyaya başlamadan önce bitmesi gereken işler vardır; sonradan yapılırsa yeni boyanın üzerinde iz kalır.</p>
    <ul>
      <li>Klima, kombi ve tesisat tamirlerinden kalan kırık ve kanalların kapatılması</li>
      <li>Sökülen dolap, raf, TV ünitesi ve perde kornişlerinin dübel deliklerinin doldurulması</li>
      <li>Dökülen ya da boşalan sıvanın yenilenmesi (<a href="/hizmetler/alci-siva">alçı ve sıva işleri</a>)</li>
      <li>Priz ve anahtar çevresindeki kırıkların düzeltilmesi</li>
      <li>Pencere altı ve köşelerdeki rutubetli bölgelerin kazınıp hazırlanması</li>
    </ul>

    <h2>Boya Sonrası Tamamlayıcı İşler</h2>
    <p>Duvarlar yenilendiğinde gözünüze çarpacak küçük detayları da aynı ziyarette tamamlıyoruz:</p>
    <ul>
      <li>Kapı, kasa, pervaz ve süpürgeliklerin boyanması</li>
      <li>Radyatör ve demir korkulukların boyanması</li>
      <li>Banyo ve mutfakta kararmış silikonların yenilenmesi</li>
      <li>Kartonpiyer ek yerlerinin derzlenmesi</li>
      <li>Priz kapakları ve aksesuarların yerine takılması, iş sonu kaba temizlik</li>
    </ul>

    <h2>Kısmi Tadilat</h2>
    <p>Bütün evi yenilemek zorunda değilsiniz. Tek oda, yalnızca salon ve koridor, sadece tavanlar ya da yalnızca rutubetli duvarlar için de çalışıyoruz. Kısmi işlerde yeni boyanan duvarla eski duvar arasındaki ton farkını azaltmak için duvarın tamamını köşeden köşeye boyamayı öneririz; yama şeklinde rötuş neredeyse her zaman belli olur.</p>

    <h2>Komple Tadilat Planlaması</h2>
    <p>Daireyi baştan sona yenileyecekseniz en büyük tasarruf doğru sıralamadan gelir. Kırım ve tesisat işleri bitmeden alçıya, zemin döşenmeden son kat boyaya geçilmez. Keşifte hangi işin ne zaman yapılacağını gösteren basit bir takvim çıkarırız. Boya, alçı ve sıvayı kendi ekibimiz yapar; diğer kalemlerde koordinasyonu üstlenir, hangi işin kim tarafından yapılacağını teklifte açıkça belirtiriz.</p>

    <h2>Kiracı ve Ev Sahipleri İçin</h2>
    <p>Adana'da en sık yaptığımız işlerden biri kiracı değişimindeki hızlı yenilemedir. Boş dairede delikler kapatılır, lekeler örtülür, tavan ve duvarlar boyanır; çoğu 2+1 daire 2–3 günde yeni kiracıya hazır olur. Ev sahipleri için dayanıklı ve kolay rötuşlanan açık tonları, kiracılar için ise yalnızca gerekli duvarları kapsayan ekonomik çözümü öneriyoruz.</p>

    <h2>Tadilat Fiyatı Nasıl Belirlenir?</h2>
    <p>Tadilat işleri birbirine benzemediği için tek bir metrekare fiyatı vermek yanıltıcı olur. Keşifte yapılacak işler listelenir ve her kalem ayrı fiyatlandırılır; böylece bütçenize göre hangi işi şimdi, hangisini sonra yaptıracağınıza siz karar verirsiniz. Boya ve alçı kalemleri için tahmini rakamları <a href="/fiyatlar">fiyatlar sayfasında</a> bulabilirsiniz.</p>
    <p>İşin kapsamını birlikte çıkarmak için <a href="/#teklif">ücretsiz keşif</a> isteyin; <a href="/hizmetler/boya-badana">boya badana</a> ile birlikte planlanan onarımlar toplam maliyeti düşürür.</p>
`, { layout: 'bant', photos: {
  'Boya Öncesi Onarımlar': ['macun-yuzey', 'Dübel delikleri ve kırıklar boyadan önce kapatılır.'],
  'Boya Sonrası Tamamlayıcı İşler': ['kapi-pervaz-boya', 'Kapı, kasa ve pervazlar aynı ziyarette boyanır.'],
  'Komple Tadilat Planlaması': ['kara-siva', 'Kırım ve sıva, boyadan önce tamamlanır.'],
} })}
${faqBlock(faq, 'Tadilat Hakkında Sorular')}
${quoteForm({ job: 'Tadilat' })}
${relatedLinks(s.path)}`;
  return {
    path: s.path, file: 'hizmetler/tadilat.html',
    title: 'Adana Tadilat ve Küçük Onarım İşleri | Boya Öncesi ve Sonrası',
    desc: 'Adana\'da boya öncesi ve sonrası tadilat, küçük onarım, kısmi ve komple tadilat planlaması. Kalem kalem yazılı teklif, ücretsiz keşif.',
    theme: 'tadilat', ogPhoto: 'tadilat',
    body, crumbs, faq,
    schemas: [serviceSchema({ name: 'Tadilat ve Onarım İşleri', description: 'Adana\'da boya öncesi ve sonrası onarım, kısmi ve komple tadilat işleri.', path: s.path })],
  };
}

/* ---------- FİYATLAR ---------- */
export function fiyatlarPage() {
  const path = '/fiyatlar';
  const crumbs = [{ name: 'Ana Sayfa', path: '/' }, { name: 'Fiyatlar', path }];
  const faq = [
    ['Hesaplayıcıdaki fiyat kesin mi?', 'Hayır, bütçe yapmanız için tahmini bir aralıktır. Duvarların durumu, tavan yüksekliği, boya markası ve eşya durumu yerinde görülmeden kesin fiyat verilemez. Keşiften sonra yazılı ve kalem kalem teklif alırsınız.'],
    ['Metrekare fiyatı zemin alanına göre mi hesaplanır?', 'Hayır. Boya ve alçı, boyanacak duvar ve tavan yüzeyi üzerinden hesaplanır. Bir dairenin duvar yüzeyi, zemin alanının kabaca 2,5–3 katıdır; 100 m² bir dairede yaklaşık 250–300 m² duvar boyanır.'],
    ['En ucuz teklif neden riskli olabilir?', 'Çok düşük teklifler genellikle tek kat boya, astarsız uygulama, sulandırılmış boya ya da hazırlığın atlanması anlamına gelir. Teklifleri karşılaştırırken kat sayısını, boya markasını ve hazırlık işlerinin dahil olup olmadığını mutlaka sorun.'],
    ['Ödeme nasıl yapılıyor?', 'Ödeme planı teklifte yazılır. Genel uygulama, malzeme alımı için bir ön ödeme ve iş tesliminde kalan tutarın ödenmesi şeklindedir. İş bitmeden tamamının istenmesi söz konusu değildir.'],
  ];
  const body = `
${pageHero({ h1: 'Adana Boya Badana Fiyatları ve Fiyat Hesaplayıcı', lead: `Daire tipine ve metrekareye göre tahmini aralıklar. Rakamlar ${SITE.priceUpdated} itibarıyla bilgilendirme amaçlıdır; kesin fiyat ücretsiz keşiften sonra yazılı verilir.`, waText: 'Merhaba, boya badana fiyatı almak istiyorum.', crumbs, photo: 'kesif-olcum', design: 'kenar', eyebrow: 'Ölçüye göre teklif', jump: [['hesaplayici', 'Hesaplayıcı'], ['birim', 'Birim fiyatlar'], ['ipuclari', 'Maliyet düşüren ipuçları'], ['sss', 'Sorular']] })}

<section class="section" id="hesaplayici" aria-labelledby="hesap-baslik">
  <div class="wrap calc-grid">
    <form class="card form" data-calc data-k='${JSON.stringify(CALC)}' data-flats='${JSON.stringify(FLAT_TYPES.map((f) => ({ id: f.id, boya: f.boya, alci: f.alci, gun: f.gun })))}'>
      <h2 id="hesap-baslik">Fiyat Hesaplayıcı</h2>
      <fieldset><legend>Daire tipi</legend>
        <div class="chips">${FLAT_TYPES.map((f, i) => `<label><input type="radio" name="daire" value="${f.id}"${i === 1 ? ' checked' : ''}><span>${f.id}</span></label>`).join('')}</div>
      </fieldset>
      <fieldset><legend>İş türü</legend>
        <div class="chips">
          <label><input type="radio" name="is" value="boya" checked><span>Boya</span></label>
          <label><input type="radio" name="is" value="badana"><span>Ekonomik badana</span></label>
          <label><input type="radio" name="is" value="alci"><span>Saten alçı + boya</span></label>
        </div>
      </fieldset>
      <fieldset class="checks"><legend>Durum</legend>
        <label><input type="checkbox" name="tavan" checked> Tavanlar da boyanacak</label>
        <label><input type="checkbox" name="esyali"> Ev eşyalı</label>
        <label><input type="checkbox" name="renk"> Koyu renkten açık renge geçiş</label>
        <label><input type="checkbox" name="iscilik"> Malzemeyi ben alacağım (sadece işçilik)</label>
      </fieldset>
    </form>
    <div class="card calc-out" aria-live="polite">
      <p class="eyebrow">Tahmini aralık</p>
      <p class="calc-price" data-calc-out>${range(FLAT_TYPES[1].boya)}</p>
      <p data-calc-note>2+1 daire · boya · yaklaşık ${FLAT_TYPES[1].gun}</p>
      <p class="fineprint">Bu rakam bilgilendirme amaçlı bir tahmindir; teklif değildir. Duvarların durumu yerinde görülünce netleşir.</p>
      <a class="btn btn-wa btn-block" data-calc-wa href="${waLink()}" target="_blank" rel="noopener">Bu hesapla WhatsApp'tan keşif iste</a>
      <a class="btn btn-call btn-block" href="tel:${SITE.phoneE164}">${SITE.phoneDisplay}</a>
    </div>
  </div>
</section>

<section class="section alt">
  <div class="wrap prose">
    <h2>Daire Tipine Göre Tahmini Fiyatlar</h2>
    ${priceTable()}

    <h2 id="birim">Metrekare ve Metre Birim Fiyatları</h2>
    <div class="table-wrap">
    <table>
      <caption>Tahmini birim fiyatlar, malzeme + işçilik (${SITE.priceUpdated})</caption>
      <thead><tr><th scope="col">İş kalemi</th><th scope="col">Birim</th><th scope="col">Tahmini fiyat</th></tr></thead>
      <tbody>${UNIT_PRICES.map(([a, b, c]) => `<tr><th scope="row">${a}</th><td>${b}</td><td>${c}</td></tr>`).join('')}</tbody>
    </table>
    </div>
    <p class="fineprint">Birim fiyatlar toplam metrekare arttıkça düşer; çok küçük işlerde asgari iş bedeli uygulanır.</p>

    <h2>Piyasaya Göre Uygun Fiyatın Mantığı</h2>
    <p>Bir boya işinin maliyeti kabaca üç parçadan oluşur: malzeme, işçilik ve araya giren paylar. Malzeme fiyatı herkes için aşağı yukarı aynıdır. Farkı yaratan, işin kaç elden geçtiği ve ne kadar planlı yapıldığıdır.</p>
    <ul>
      <li><strong>Aracı yok.</strong> Platform ya da taşeron komisyonu ödemeden doğrudan çalışıyoruz.</li>
      <li><strong>Malzeme ölçüyle alınır.</strong> Keşifte çıkan metrekareye göre gereken kova sayısı hesaplanır; teklife fazladan malzeme yazılmaz.</li>
      <li><strong>İş günü boşa gitmez.</strong> Alçı kururken başka odada çalışılır; ekip bekleme süresini size fatura etmez.</li>
      <li><strong>Gereksiz iş önerilmez.</strong> Duvar sağlamsa saten alçı, tavan temizse tavan boyası satmaya çalışmayız.</li>
    </ul>
    <p>Buna karşılık kısmadığımız şeyler de bellidir: astar, kat sayısı ve yüzey hazırlığı. Bunlardan kısılarak düşürülen fiyat, bir yıl sonra yeniden boya masrafı olarak geri döner.</p>

    <h2>Fiyatı Etkileyen Başlıca Etkenler</h2>
    <ul>
      <li><strong>Duvarların durumu:</strong> çatlak, rutubet, kabaran eski boya ve tamir ihtiyacı</li>
      <li><strong>Boya kalitesi:</strong> plastik, silikonlu ya da tam silinebilir boya arasındaki fark</li>
      <li><strong>Renk:</strong> koyu renkten açığa geçiş ya da canlı renkler üçüncü kat gerektirebilir</li>
      <li><strong>Eşya:</strong> eşyalı evde taşıma, örtme ve oda oda çalışma süreyi uzatır</li>
      <li><strong>Tavan yüksekliği:</strong> eski binalardaki yüksek tavanlar yüzeyi ve iskele ihtiyacını artırır</li>
      <li><strong>Detaylar:</strong> kartonpiyer, kapı-pervaz, radyatör ve dolap içleri</li>
    </ul>

    <h2 id="ipuclari">Maliyeti Düşüren 8 İpucu</h2>
    <ol>
      <li><strong>Evi boşken boyatın.</strong> Taşınmadan önce ya da kiracı çıkışında yapılan boya hem ucuz hem hızlıdır.</li>
      <li><strong>Eşyalıysa odaları hazırlayın.</strong> Küçük eşyaları ve tabloları kendiniz toplarsanız işçilik süresi kısalır.</li>
      <li><strong>Aynı ya da yakın rengi seçin.</strong> Renk değişmezse çoğu duvarda iki kat yeter.</li>
      <li><strong>Az renk kullanın.</strong> Her ek renk ayrı kova ve ayrı kesim işçiliği demektir.</li>
      <li><strong>Alçı ve boyayı birlikte yaptırın.</strong> Tek ekip, tek kurulum ve tek temizlik.</li>
      <li><strong>Boyayı ihtiyaca göre seçin.</strong> Koridor ve çocuk odasına silinebilir, tavan ve az kullanılan odalara ekonomik boya.</li>
      <li><strong>Mevsimi değerlendirin.</strong> Bayram öncesi ve yaz sonu yoğun dönemlerdir; esnek tarih verebilirseniz daha uygun planlama yapılabilir.</li>
      <li><strong>Rutubetin kaynağını önce çözün.</strong> Kaynağı duran rutubet bir kez tamir edilir; durmayan her yıl yeniden masraf çıkarır.</li>
    </ol>
    <p>Hizmet ayrıntıları için <a href="/hizmetler/boya-badana">boya badana</a>, <a href="/hizmetler/alci-siva">alçı sıva</a> ve <a href="/hizmetler/tadilat">tadilat</a> sayfalarına; ilçenize özel bilgiler için ${DISTRICTS.map((d) => `<a href="${d.path}">${d.name}</a>`).join(', ')} sayfalarına bakabilirsiniz.</p>
  </div>
</section>
${faqBlock(faq, 'Fiyatlar Hakkında Sorular')}
${quoteForm()}
${relatedLinks(path)}`;
  return {
    path, file: 'fiyatlar.html',
    title: 'Adana Boya Badana Fiyatları 2026 | 1+1, 2+1, 3+1, 4+1 Hesaplayıcı',
    desc: 'Adana boya badana ve saten alçı fiyatları: 1+1, 2+1, 3+1, 4+1 daireler için tahmini aralıklar, metrekare birim fiyatları ve maliyet düşüren ipuçları.',
    theme: 'fiyat', ogPhoto: 'kesif-olcum',
    body, crumbs, faq,
  };
}

/* ---------- SSS ---------- */
export function sssPage() {
  const path = '/sss';
  const crumbs = [{ name: 'Ana Sayfa', path: '/' }, { name: 'Sık Sorulan Sorular', path }];
  const groups = [
    ['Boya ve Kuruma', [
      ['Boya kaç saatte kurur, eve ne zaman girilir?', 'Su bazlı iç cephe boyaları 1–2 saatte dokunma kuruluğuna ulaşır, ikinci kat için 4–6 saat beklenir. Odalar aynı akşam kullanılabilir; ancak boyanın tam sertleşmesi 2–3 haftayı bulur. Bu sürede duvarı silmemek ve eşyaları duvara yaslamamak gerekir.'],
      ['Adana\'nın yaz sıcağı ve nemi boyayı nasıl etkiler?', 'Yüksek sıcaklıkta boya yüzeyde çok hızlı kurur; rulo izi kalabilir ve boya yüzeye iyi tutunamayabilir. Yüksek nemde ise kuruma uzar. Yazın iç mekânda sabah erken başlıyor, pencereleri açıp hava akımı sağlıyoruz; dış cephede öğle güneşi alan yüzeyde çalışmıyoruz.'],
      ['Kışın boya yapılır mı?', 'Adana kışları ılıman geçtiği için iç cephe boyası yıl boyu yapılabilir. Yağışlı ve nemli günlerde kuruma süresi uzadığından katlar arasında daha uzun beklenir. Dış cephe boyası için yağmursuz ve kuru günler seçilir.'],
      ['Boyadan sonra koku ne kadar sürer, bebek ve hasta olan evde yapılır mı?', 'Su bazlı boyaların kokusu azdır ve iyi havalandırmayla 1–2 günde belirgin biçimde azalır. Bebek, hamile ya da solunum hassasiyeti olan biri varsa düşük kokulu boyalar tercih edilmeli ve mümkünse boya süresince o oda kullanılmamalıdır.'],
      ['Kaç kat boya atılır?', 'Standart uygulama astar üzerine iki kattır. Aynı renkte yenilemede iki kat yeterlidir; koyu renkten açığa geçişte ya da kırmızı, sarı gibi örtücülüğü düşük renklerde üçüncü kat gerekebilir.'],
    ]],
    ['Eşyalı Evde Boya', [
      ['Eşyalı evde boya yapılır mı?', 'Yapılır. Eşyalar odanın ortasına toplanıp naylonla örtülür, zemin kapatılır, priz ve pervazlar bantlanır. Oda oda ilerlendiği için evde yaşamaya devam edebilirsiniz. Eşyalı evde iş, boş eve göre yaklaşık yarım ile bir gün daha uzun sürer.'],
      ['Eşyaları kim taşıyor?', 'Koltuk, yatak, dolap gibi büyük eşyaların oda içinde kaydırılmasını ekip yapar. Kırılacak eşyalar, tablolar, perdeler ve dolap üstündeki küçük eşyaları önceden sizin toplamanızı rica ediyoruz; hem güvenli olur hem süre kısalır.'],
      ['Boya sırasında evde bulunmam gerekir mi?', 'Şart değildir. İşin başında birlikte kontrol edip gün sonunda durumu fotoğrafla paylaşıyoruz. Teslimde ise gün ışığında birlikte bakmanızı isteriz.'],
      ['İş bitince temizlik yapılıyor mu?', 'Evet. Bantlar sökülür, naylonlar toplanır, zemindeki boya ve alçı tozu süpürülür ve eşyalar yerine çekilir. Detaylı ev temizliği teklife dahil değildir.'],
    ]],
    ['Alçı, Çatlak ve Rutubet', [
      ['Alçı çatlakları neden olur, tehlikeli midir?', 'İnce, saç teli gibi kılcal çatlaklar çoğunlukla sıva ve alçının kuruyup çekmesinden ya da ısı farkından kaynaklanır ve yapısal bir sorun göstermez. Genişleyen, çapraz ilerleyen ya da parmak girecek kadar açılan çatlaklarda ise boyadan önce bir inşaat mühendisine danışılmalıdır.'],
      ['Çatlaklar boyadan sonra tekrar çıkar mı?', 'Sadece macunla kapatılan çatlak çoğu zaman aynı yerden yeniden açılır. Çatlağı açıp esnek dolgu ve file bantla onardığımızda bu risk belirgin biçimde azalır; ancak bina hareket etmeye devam ediyorsa hiçbir onarım sonsuza kadar garanti edilemez.'],
      ['Rutubet ve küf kalıcı olarak çözülür mü?', 'Kaynağına bağlıdır. Havalandırma yetersizliğinden kaynaklanan yoğuşma küfü, doğru hazırlık ve küf dirençli boyayla büyük ölçüde kontrol altına alınır. Çatı, dış cephe ya da tesisat kaynaklı nemde ise önce kaynağın onarılması gerekir; aksi halde boya birkaç ayda yeniden kabarır.'],
      ['Saten alçıdan sonra ne kadar beklenir?', 'İnce saten alçı için genellikle 24–48 saat yeterlidir. Kalın sıva ve tamirlerde bu süre birkaç güne çıkar. Adana\'da nemli günlerde süreyi kısaltmıyor, alçının rengi eşit biçimde açılana kadar bekliyoruz.'],
    ]],
    ['Fiyat, Keşif ve Süreç', [
      ['Keşif ücretli mi?', 'Adana merkezde (Seyhan, Çukurova, Yüreğir, Sarıçam) keşif ücretsizdir ve teklifi kabul etme zorunluluğu getirmez.'],
      ['Telefonda fiyat verebilir misiniz?', 'Daire tipi ve işin türüne göre tahmini bir aralık söyleyebiliriz; fotoğraf ve video gönderirseniz bu aralığı daraltırız. Kesin fiyat için duvarları yerinde görmemiz gerekir.'],
      ['Ne kadar önceden randevu almalıyım?', 'Keşif için çoğu zaman aynı hafta içinde gün verebiliyoruz. Bayram öncesi ve yaz sonu gibi yoğun dönemlerde işe başlama tarihi için bir–iki hafta önceden haber vermeniz iyi olur.'],
      ['Hangi marka boyaları kullanıyorsunuz?', 'Piyasada bilinen, bayiden faturalı alınan markalarla çalışıyoruz ve teklifte markayı ve ürün adını açıkça yazıyoruz. Tercih ettiğiniz bir marka varsa onunla da çalışırız.'],
      ['Adana merkez dışına da geliyor musunuz?', 'Önceliğimiz dört merkez ilçedir. Diğer ilçelerdeki işler için önce fotoğrafla ön değerlendirme yapıyor, işin büyüklüğüne göre keşif planlıyoruz.'],
    ]],
  ];
  const SSS_FOTO = [
    ['ic-cephe-boya', 'İki kat arasında kuruma süresi beklenir.'],
    ['tavan-badana', 'Eşyalar boya boyunca naylonla örtülü kalır.'],
    ['catlak-file-bant', 'Çatlaklar file bantla onarılır.'],
    ['kesif-olcum', 'Keşifte duvarlar yerinde ölçülür.'],
  ];
  const all = groups.flatMap(([, qs]) => qs);
  const body = `
${pageHero({ h1: 'Boya Badana, Alçı ve Tadilat: Sık Sorulan Sorular', lead: 'Boya kuruma süresi, eşyalı evde boya, alçı çatlakları, rutubet ve Adana\'nın sıcağı ile neminin etkisi hakkında en çok sorulanlar.', waText: 'Merhaba, boya badana hakkında bir sorum var.', crumbs, photo: 'renk-secimi', design: 'kenar-ters', eyebrow: 'Merak edilenler', jump: [['grup-1', 'Boya ve kuruma'], ['grup-2', 'Eşyalı ev'], ['grup-3', 'Alçı ve rutubet'], ['grup-4', 'Fiyat ve keşif']] })}
<section class="section">
  <div class="wrap narrow">
    ${groups.map(([g, qs], i) => `<div class="sss-grup"><h2 id="grup-${i + 1}">${g}</h2>${figure(...SSS_FOTO[i])}</div>
    <div class="faq">
      ${qs.map(([q, a]) => `<details><summary><h3>${q}</h3></summary><p>${a}</p></details>`).join('\n      ')}
    </div>`).join('\n    ')}
    <p>Aradığınız cevabı bulamadıysanız <a href="${waLink('Merhaba, bir sorum var:')}" target="_blank" rel="noopener">WhatsApp'tan sorun</a> ya da <a href="/fiyatlar">fiyatlar sayfasına</a> göz atın.</p>
  </div>
</section>
${quoteForm()}
${relatedLinks(path)}`;
  return {
    path, file: 'sss.html',
    title: 'Sık Sorulan Sorular | Adana Boya Badana, Alçı, Tadilat',
    desc: 'Boya kaç saatte kurur, eşyalı evde boya nasıl yapılır, alçı çatlakları neden olur, Adana\'nın sıcağı ve nemi boyayı nasıl etkiler? Tüm cevaplar burada.',
    theme: 'sss', ogPhoto: 'renk-secimi',
    body, crumbs, faq: all,
  };
}

export function notFoundPage() {
  return {
    path: '/404', file: '404.html', noindex: true,
    title: 'Sayfa Bulunamadı | Adana Boya Badana',
    desc: 'Aradığınız sayfa bulunamadı.',
    body: `<section class="page-hero"><div class="wrap"><h1>Sayfa bulunamadı</h1><p class="lead">Aradığınız sayfa taşınmış ya da kaldırılmış olabilir. <a href="/">Ana sayfaya</a> dönebilir, <a href="/fiyatlar">fiyatlara</a> bakabilir ya da bizi arayabilirsiniz.</p>${ctaButtons()}</div></section>`,
  };
}
