import { SITE, FLAT_TYPES, UNIT_PRICES } from '../site.mjs';
import { ctaButtons, tl } from '../layout.mjs';

const ikiArtiBir = FLAT_TYPES.find((f) => f.id === '2+1');
const alciBoya = [ikiArtiBir.boya[0] + ikiArtiBir.alci[0], ikiArtiBir.boya[1] + ikiArtiBir.alci[1]];
const alciBirim = UNIT_PRICES.find((u) => u[0].startsWith('Saten alçı'));
const [birimAlt, birimUst] = alciBirim[2].match(/\d+/g).map(Number);

// Örnek oda: 4 × 5 m salon, boyanacak duvar 44 m²; iki katta toplam yaklaşık 2 mm saten alçı, 1 mm için 1 kg/m²
const ornekAlan = 44;
const ornekKg = ornekAlan * 2 * 1;
const ornekTorba = Math.ceil(ornekKg / 25);

export default {
  slug: 'saten-alci-mi-macun-mu',
  date: '2027-01-01', dateText: '1 Ocak 2027', read: '6 dakikalık okuma',
  title: 'Saten Alçı mı Macun mu? Hangi Duvara Hangisi Gerekir',
  desc: 'Saten alçı duvarın tamamını düzeltir, macun küçük kusurları kapatır. Hangi duvarda hangisi gerekir, kalınlık ve kuruma farkları neler? Karşılaştırmalı rehber.',
  h1: 'Saten Alçı mı Macun mu?',
  lead: 'İkisi de boyadan önce duvarı düzeltir ama aynı işi yapmaz. Hangisinin gerektiğini duvarın durumu belirler; yanlış seçim ya gereksiz masraf ya da boyadan sonra ortaya çıkan dalga ve iz demektir.',
  summary: 'Saten alçı ile macun arasındaki fark nedir, hangi duvarda hangisi gerekir, boyadan önce ne kadar beklenir?',
  photo: 'saten-alci', eyebrow: 'Rehber · Alçı ve macun',
  job: 'Alçı', faqTitle: 'Saten Alçı ve Macun Hakkında Sorular',
  waText: 'Merhaba, duvarlarım için saten alçı mı macun mu gerektiğini öğrenmek ve fiyat almak istiyorum.',
  jump: [['kisa-cevap', 'Kısa cevap'], ['fark', 'Farklar'], ['macun-yeter', 'Macun yeterse'], ['alci-gerek', 'Saten alçı gerekirse'], ['test', 'Işık testi'], ['kuruma', 'Kuruma ve astar'], ['fiyat', 'Fiyat'], ['sss', 'Sorular']],
  photos: {
    'Macun Hangi Duvarda Yeterlidir?': ['macun-yuzey', 'Çivi delikleri ve küçük kırıklar için hazır macun yeterlidir.'],
    'Kendi Duvarınızı Nasıl Değerlendirirsiniz?': ['kesif-olcum', 'Duvarın durumu keşifte yerinde görülerek değerlendirilir.'],
  },
  content: `
  <h2 id="kisa-cevap">Kısa Cevap</h2>
  <p><strong>Duvarın tamamı dalgalı, pürüzlü ya da yamalıysa saten alçı; duvar düzgün ve yalnızca çivi deliği, çizik, küçük kırık varsa macun gerekir.</strong> Saten alçı, suyla karılan alçı esaslı bir tozdur ve bütün yüzeye ince bir tabaka hâlinde çekilerek duvarı baştan sona pürüzsüzleştirir. Macun ise kovadan kullanıma hazır çıkan akrilik esaslı bir dolgudur; sağlam duvardaki noktasal kusurları kapatır. Biri diğerinin yerine geçmez, çoğu işte ikisi birlikte kullanılır.</p>

  <h2 id="fark">Saten Alçı ile Macun Arasındaki Farklar</h2>
  <p>Aşağıdaki değerler üretici teknik föylerinden alınmıştır; markaya göre küçük farklar olabilir, esas olan kullanılan ürünün kendi föyüdür.</p>
  <table>
    <thead><tr><th scope="col">Özellik</th><th scope="col">Saten alçı</th><th scope="col">Hazır macun</th></tr></thead>
    <tbody>
      <tr><th scope="row">Yapısı</th><td>Alçı esaslı toz, suyla karılır</td><td>Akrilik esaslı, kullanıma hazır</td></tr>
      <tr><th scope="row">Ne için</th><td>Bütün yüzeyi düzeltmek</td><td>Delik, çizik, küçük tamir</td></tr>
      <tr><th scope="row">Uygulama kalınlığı</th><td>1–2 mm</td><td>Tek katta yaklaşık 1 mm</td></tr>
      <tr><th scope="row">Sarfiyat</th><td>1 mm kalınlık için yaklaşık 1 kg/m²</td><td>Tek katta 0,5–1,5 kg/m²</td></tr>
      <tr><th scope="row">Çalışma süresi</th><td>Karıldıktan sonra yaklaşık 90 dakika</td><td>Hazır gelir, karma gerekmez</td></tr>
      <tr><th scope="row">Zımpara</th><td>Kuruduktan sonra</td><td>24 saat sonra</td></tr>
      <tr><th scope="row">Uygulama sıcaklığı</th><td>+5°C ile +35°C arası</td><td>+5°C ile +30°C arası</td></tr>
    </tbody>
  </table>
  <p>Tablodaki en önemli satır ilk ikisidir. Saten alçı bir yüzey kaplamasıdır; macun bir tamir malzemesidir. Macunla bütün bir duvarı düzeltmeye çalışmak pahalı ve yavaş olur, saten alçıyla tek bir çivi deliğini kapatmak için bütün torbayı karmak da anlamsızdır.</p>

  <h2 id="macun-yeter">Macun Hangi Duvarda Yeterlidir?</h2>
  <p>Duvarın kendisi düzgünse ve sorun noktasalsa macun ve boya yeterlidir. Tipik durumlar:</p>
  <ul>
    <li>Tablo, raf ve perde için açılmış çivi ve dübel delikleri</li>
    <li>Eşya çarpmasıyla oluşan küçük kırıklar ve çizikler</li>
    <li>Priz ve anahtar çevresindeki ufak boşluklar</li>
    <li>Daha önce saten alçı çekilmiş, hâlâ düzgün duran ve yalnızca renk yenilenecek duvarlar</li>
    <li>Tek tük, hareket etmeyen kılcal çatlaklar</li>
  </ul>
  <p>Macun ince katlar hâlinde çekilir. Derin bir deliği tek seferde doldurmak yerine iki ince kat atmak gerekir; üretici föylerinde katlar arasında 2–4 saat beklenmesi istenir. Kalın sürülen macun geç kurur ve çöker, boyadan sonra yeri belli olur.</p>

  <h2 id="alci-gerek">Saten Alçı Hangi Duvarda Gerekir?</h2>
  <p>Sorun noktasal değil de yüzeyin geneline yayılmışsa macunla uğraşmak yerine duvarın tamamına <a href="/hizmetler/alci-siva">saten alçı</a> çekilir:</p>
  <ul>
    <li>Yeni yapılmış ya da hiç alçı görmemiş sıvalı duvarlar ve brüt beton tavanlar</li>
    <li>Yandan ışık vurunca dalgası, mala ve rulo izi görünen duvarlar</li>
    <li>Yıllar içinde birçok kez tamir görmüş, yama yerleri belli olan yüzeyler</li>
    <li>Kabaran eski boyası geniş alanda kazınmış duvarlar</li>
    <li>Yaygın kılcal çatlakları olan yüzeyler</li>
    <li>İpek mat ya da yarı mat gibi ışığı yansıtan bir boya seçilen odalar; parlaklık arttıkça kusur daha çok görünür</li>
  </ul>
  <p>Saten alçı bir dolgu sıvası değildir. Föylerde uygulama kalınlığı 1–2 mm olarak verilir; duvardaki bozukluk bundan derinse önce sıva tamiri yapılır, saten alçı en son kat olarak çekilir. Çatlaklar da alçıyla örtülmez; önce açılır, gerekiyorsa file bantla güçlendirilir, alçı bunun üzerine gelir.</p>
  <p><strong>Örnek:</strong> 4 × 5 metrelik bir salonda kapı ve pencere düşüldükten sonra yaklaşık ${ornekAlan} m² duvar kalır. İki katta toplam 2 mm kalınlık için ${ornekAlan} × 2 = ${ornekKg} kg saten alçı gerekir; bu da 25 kg'lık ${ornekTorba} torba eder. Duvar ne kadar bozuksa sarfiyat o kadar artar.</p>

  <h2 id="test">Kendi Duvarınızı Nasıl Değerlendirirsiniz?</h2>
  <p>Usta çağırmadan önce üç basit kontrolle duvarın neye ihtiyacı olduğunu kabaca görebilirsiniz:</p>
  <ol>
    <li><strong>Işık testi.</strong> Odayı karartın, telefonun fenerini duvara neredeyse paralel tutun. Dalga, yama ve rulo izleri gölge yaparak ortaya çıkar. Birkaç nokta varsa macun, duvarın geneli gölgeliyse saten alçı işidir.</li>
    <li><strong>El testi.</strong> Avucunuzu duvarda gezdirin. Elinize beyaz toz geliyorsa yüzey tozuyor demektir; boyadan önce astar gerekir.</li>
    <li><strong>Tıklatma.</strong> Parmak ucuyla vurduğunuzda boş ses gelen yerlerde sıva altyüzeyden ayrılmıştır. Burası ne macunla ne alçıyla düzelir; sökülüp yeniden sıvanması gerekir.</li>
  </ol>
  <p>Duvarda kabarma, küf ya da tuzlanma görüyorsanız önce nemin kaynağı bulunmalıdır. Genişleyen, çapraz ilerleyen ya da kolon ve kiriş üzerinden geçen çatlaklar için de boyacıdan önce bir inşaat mühendisine danışın.</p>

  <h2 id="nem">Nemli Yerlerde İkisine de Dikkat</h2>
  <p>Alçı suyu sevmez. Üretici föyleri saten alçı çekilmiş yüzeyin su ile temas ettirilmemesini açıkça yazar. Hazır iç cephe macunları da kuru yüzey ister. Bu yüzden duş çevresi, su sızdıran pencere altı ve zeminden nem çeken duvarlarda alçı ya da macun kalıcı çözüm olmaz; kabarır ve dökülür.</p>
  <p>Adana'da kışlar yağışlı geçtiği için kuzeye bakan odalarda ve zemin katlarda bu sorunla sık karşılaşılır. Böyle bir duvarda sıra farklıdır: önce nem kesilir, yüzey kurutulur, neme dayanıklı tamir harcı kullanılır. Ayrıntısı <a href="/blog/rutubetli-duvar-nasil-boyanir">rutubetli duvar nasıl boyanır</a> yazımızda anlatılıyor. Yaz aylarında ise öğle saatlerinde sıcaklık föylerdeki üst sınırı aşabildiği için alçı işi sabah erken saatlere alınır.</p>

  <h2 id="kuruma">Kuruma, Zımpara ve Astar</h2>
  <p>İnce çekilmiş saten alçı normal koşullarda bir iki günde kurur; nemli havada ve kapalı odada süre uzar. Rengi her yerde aynı açık tona dönmeden zımparaya ve boyaya geçilmez. Macunda zımpara için föylerde 24 saat beklenmesi istenir.</p>
  <p>İkisinin üzerine de doğrudan boya sürülmez. Alçı ve macun boyayı hızla emer; astarsız boyanan duvarda renk dalgalanır ve boya daha çok gider. Üreticiler bu yüzeyler için dolgulu astar yerine ince, şeffaf saten alçı astarını önerir. Astarın üzerine boya için beklenecek süre ürüne göre 6 ile 24 saat arasında değişir; kovanın etiketine bakın.</p>
  <p><strong>Güvenlik notu:</strong> Alçı ve macun zımparası çok ince toz çıkarır. Zımpara yapılırken toz maskesi ve gözlük takılır, oda kapısı kapalı tutulur, çocuklar ve evcil hayvanlar odaya alınmaz.</p>

  <h2 id="fiyat">Fiyata Etkisi</h2>
  <p>Çivi deliği ve küçük kırıkların macunlanması boya hazırlığının parçasıdır. Saten alçı ise ayrı bir iş kalemidir: iki kat ve zımpara dahil tahmini birim fiyatımız metrekare başına <strong>${alciBirim[2]}</strong>'dir (${SITE.priceUpdated}). Yukarıdaki ${ornekAlan} m²'lik salon duvarları için bu, yaklaşık ${tl(ornekAlan * birimAlt)} – ${tl(ornekAlan * birimUst)} TL eder.</p>
  <p>Boş bir 2+1 dairede yalnızca boya için tahmini aralığımız ${tl(ikiArtiBir.boya[0])} – ${tl(ikiArtiBir.boya[1])} TL, bütün duvarlara saten alçı ve boya için ${tl(alciBoya[0])} – ${tl(alciBoya[1])} TL'dir. Rakamlar tahmini aralıktır; net tutar keşiften sonra yazılı verilir. Her odaya alçı gerekmeyebilir; yalnızca salona ya da en bozuk duvarlara çektirmek bütçeyi dengeler. Kendi evinize göre rakam için <a href="/fiyatlar#hesaplayici">fiyat hesaplayıcıya</a> bakabilirsiniz.</p>

  <h2 id="kesif">Duvarınıza Birlikte Bakalım</h2>
  <p>Duvarların fenerle yandan çekilmiş birkaç fotoğrafını WhatsApp'tan gönderin; macunun yetip yetmeyeceğini ve tahmini fiyat aralığını söyleyelim. <a href="/adana/seyhan-boya-badana">Seyhan</a>, Çukurova, Yüreğir ve Sarıçam'da keşif ücretsizdir.</p>
  ${ctaButtons('Merhaba, duvarlarım için saten alçı mı macun mu gerektiğini öğrenmek ve fiyat almak istiyorum.')}`,
  faq: [
    ['Saten alçı ile macun aynı şey mi?', 'Hayır. Saten alçı suyla karılan alçı esaslı bir tozdur ve duvarın tamamına ince bir tabaka olarak çekilir. Macun kullanıma hazır, akrilik esaslı bir dolgudur ve delik, çizik gibi noktasal kusurlar için kullanılır.'],
    ['Saten alçı yapılmadan boya olur mu?', 'Duvar düzgünse olur; delikler macunla kapatılır, astar ve boya yapılır. Duvar dalgalı, yamalı ya da yaygın çatlaklıysa boya bu kusurları gizlemez, parlaklığı olan boyalarda daha da belirginleştirir.'],
    ['Saten alçıdan sonra ne zaman boya yapılır?', 'İnce çekilmiş saten alçı normal koşullarda bir iki günde kurur; nemli ve soğuk havada süre uzar. Yüzeyin rengi her yerde aynı açık tona döndükten sonra zımpara, astar ve boya yapılır.'],
    ['Saten alçı üzerine astar şart mı?', 'Evet. Alçı boyayı hızla emdiği için astarsız boyamada renk dalgalanır ve boya sarfiyatı artar. Üreticiler alçı ve macun yüzeyler için ince, şeffaf saten alçı astarını önerir.'],
    ['Banyoya saten alçı yapılır mı?', 'Suyla doğrudan temas eden yerlerde yapılmaz; üretici föyleri saten alçı çekilmiş yüzeyin su ile temas ettirilmemesini ister. Islak ve nem alan bölgelerde neme dayanıklı, çimento esaslı malzemeler kullanılır.'],
  ],
};
