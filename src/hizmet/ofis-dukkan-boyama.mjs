import { SITE, UNIT_PRICES } from '../site.mjs';
import { ctaButtons } from '../layout.mjs';
const ic = UNIT_PRICES.find(([ad]) => ad.startsWith('İç cephe'))[2];
const tavan = UNIT_PRICES.find(([ad]) => ad.startsWith('Tavan'))[2];

export default {
  slug: 'ofis-dukkan-boyama', name: 'Ofis ve Dükkân Boyama', updated: '2027-01-02',
  title: 'Adana Ofis ve Dükkân Boyama | Mesai Dışı Çalışma Planı',
  desc: 'Adana\'da ofis, dükkân, muayenehane ve mağaza boyama: işyerini kapatmadan bölüm bölüm çalışma, doğru boya seçimi, fiyatı belirleyenler. Ücretsiz keşif.',
  h1: 'Adana Ofis ve Dükkân Boyama',
  lead: 'İşyerinde asıl maliyet çoğu zaman boya değil, kapalı kalınan gündür. Bu yüzden önce çalışma saatlerinizi, sonra duvarları konuşuruz.',
  photo: 'ofis-boyama', design: 'kenar', theme: 'boya', eyebrow: 'Ofis · Mağaza · Muayenehane',
  job: 'Boya', faqTitle: 'İşyeri Boyama Hakkında Sorular', layout: 'bant',
  waText: 'Merhaba, işyerimi boyatmak istiyorum. Mesai dışı çalışma için keşif ve fiyat alabilir miyim?',
  jump: [['planlama', 'Planlama'], ['alanlar', 'Alana göre boya'], ['koruma', 'Eşya ve cihazlar'], ['kiralik', 'Kiralık işyeri'], ['hazirlik', 'Hazırlık listesi'], ['fiyat', 'Fiyat'], ['sss', 'Sorular']],
  photos: {
    'İşi Durdurmadan Boyama: Üç Yol': ['kesif-olcum', 'Keşifte ölçüyle birlikte çalışma saatleri de not edilir.'],
    'Kiralık İşyerinde Teslim Öncesi Boya': ['macun-yuzey', 'Tabela ve raf delikleri boyadan önce kapatılır.'],
  },
  content: `
  <h2 id="planlama">İşi Durdurmadan Boyama: Üç Yol</h2>
  <ul>
    <li><strong>Bölüm bölüm:</strong> Ofis odalara ayrılır; ekip boyanan odadan çıkar, diğerlerinde çalışma sürer. Toz çıkaran zımpara işi baştan bitirilir.</li>
    <li><strong>Mesai dışı:</strong> Akşam ya da hafta sonu çalışılır. Katlar arası bekleme süresi nedeniyle bir duvarın iki katı çoğunlukla aynı akşama sığmaz; iş günlere bölünür.</li>
    <li><strong>Kısa kapanış:</strong> Küçük dükkânlarda bir iki günlük kapanış, haftaya yayılan çalışmadan daha az yorucu olabilir.</li>
  </ul>
  <p>Hangisinin uygun olduğu alanın büyüklüğüne, duvarların durumuna ve bina kurallarına bağlıdır. İş hanı ve sitelerde gürültü saatlerini yönetimden önceden öğrenin.</p>

  <h2 id="alanlar">Hangi Alana Hangi Boya?</h2>
  <div class="table-wrap"><table>
    <caption>İşyerinde alana göre boya seçimi</caption>
    <thead><tr><th scope="col">Alan</th><th scope="col">Duvar neye dayanmalı?</th><th scope="col">Uygun seçim</th></tr></thead>
    <tbody>
      <tr><th scope="row">Giriş, koridor, bekleme alanı</th><td>El ve çanta izi, sık silme</td><td>Silinebilir, ipek mat boya</td></tr>
      <tr><th scope="row">Çalışma odası, toplantı odası</th><td>Ekrana yansıyan ışık</td><td>Mat, açık ve nötr renk</td></tr>
      <tr><th scope="row">Mutfak, çay ocağı, lavabo</th><td>Buhar ve leke</td><td>Neme dayanıklı, silinebilir boya</td></tr>
      <tr><th scope="row">Mağaza vitrin duvarı</th><td>Spot ışık altında pürüz</td><td><a href="/hizmetler/alci-siva">Saten alçı</a> üzerine mat boya</td></tr>
      <tr><th scope="row">Depo, arşiv</th><td>Sürtünme, düşük bütçe</td><td>Ekonomik badana</td></tr>
    </tbody>
  </table></div>
  <p>Sağlık ve gıda işletmelerinde duvar kaplamasıyla ilgili özel kurallar olabilir. Boyayı seçmeden önce bağlı olduğunuz kurumun şartlarını kontrol edin.</p>

  <h2 id="koruma">Bilgisayar, Evrak ve Ürünlerin Korunması</h2>
  <p>Zımpara tozu elektronik cihazların en büyük düşmanıdır. Çalışılacak bölümdeki bilgisayar ve yazıcılar kapatılıp örtülür, mümkünse başka odaya alınır. Evrak dolapları bantlanır, mağazada ürünler kapalı koliye konur. Klima çalışıyorsa toz bütün ofise dağılır; zımpara sırasında kapatılması gerekir.</p>

  <h2 id="kiralik">Kiralık İşyerinde Teslim Öncesi Boya</h2>
  <p>Yeni bir dükkân tutarken ya da çıkarken ilk bakılacak yer kira sözleşmesidir: duvarlar hangi renkte, hangi durumda teslim edilecek? Tabela, raf ve kablo kanalı delikleri boyadan önce doldurulur. Eski kurumsal rengi beyaza çevirmek koyu tonlarda üçüncü kat gerektirebilir; bunu teklifte ayrıca sorun. Girerken ve çıkarken tarihli fotoğraf çekmek iki tarafı da korur.</p>

  <h2 id="hazirlik">Keşiften Önce Hazırlık Listesi</h2>
  <ol>
    <li>Boyanacak bölümleri ve boyanmayacak yüzeyleri yazın.</li>
    <li>Çalışılabilecek saatleri ve kapalı kalabileceğiniz günleri belirleyin.</li>
    <li>Kurumsal renginizin kodu varsa hazırlayın.</li>
    <li>Binada yük asansörü, otopark ve gürültü kurallarını öğrenin.</li>
    <li>Anahtar teslimi ve alarm için bir sorumlu seçin.</li>
  </ol>

  <h2 id="fiyat">İşyeri Boyama Fiyatı</h2>
  <p>Tahmini aralıklarımız duvar boyasında metrekarede <strong>${ic}</strong>, tavanda <strong>${tavan}</strong> (${SITE.priceUpdated}). İşyerinde farkı eşya yoğunluğu, tavan yüksekliği, renk değişimi ve mesai dışı çalışma yaratır. Bütün kalemler <a href="/fiyatlar#birim">birim fiyatlar</a> bölümünde; kesin rakam keşiften sonra yazılı verilir.</p>
  <p>Çarşı içindeki eski iş hanları için <a href="/adana/seyhan-boya-badana">Seyhan</a>, yeni ofis ve muayenehaneler için <a href="/adana/cukurova-boya-badana">Çukurova</a> sayfamıza bakabilirsiniz.</p>
  ${ctaButtons('Merhaba, işyerim için boya keşfi istiyorum. Çalışma saatlerimizi de iletebilirim.')}`,
  faq: [
    ['Ofis boyanırken çalışmaya devam edebilir miyiz?', 'Birden fazla odanız varsa genellikle evet. Boyanan oda boşaltılır, diğerlerinde çalışma sürer. Tek hacimli açık ofislerde akşam ya da hafta sonu çalışmak daha uygundur.'],
    ['Boya kokusu müşterileri rahatsız eder mi?', 'Su bazlı iç cephe boyalarının kokusu azdır ve havalandırmayla hafifler. Kapı ve metal yüzeylerde kullanılan solvent bazlı boyalar daha yoğun kokar; bu işler mesai dışına ya da hafta sonuna alınabilir.'],
    ['Kurumsal rengimizi aynen tutturabilir misiniz?', 'Elinizde renk kodu varsa boya o koda göre hazırlatılır. Kod yoksa kartelayla en yakın ton seçilir ve duvarda küçük bir deneme yapılır; ekrandaki renk duvardakiyle birebir aynı görünmez.'],
    ['Mesai dışı çalışma fiyatı artırır mı?', 'Artırabilir; çalışma saati, günlere bölünme ve her akşam toparlanma süresi işçiliği etkiler. Keşifte normal ve mesai dışı seçenekleri ayrı ayrı isteyip karşılaştırabilirsiniz.'],
  ],
};
