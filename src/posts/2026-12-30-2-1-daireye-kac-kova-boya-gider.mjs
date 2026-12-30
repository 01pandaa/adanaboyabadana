import { SITE, FLAT_TYPES } from '../site.mjs';
import { ctaButtons, tl } from '../layout.mjs';

const ikiArtiBir = FLAT_TYPES.find((f) => f.id === '2+1');

export default {
  slug: '2-1-daireye-kac-kova-boya-gider',
  date: '2026-12-30', dateText: '30 Aralık 2026', read: '6 dakikalık okuma',
  title: '2+1 Daireye Kaç Kova Boya Gider? Adım Adım Hesaplama',
  desc: '2+1 daire için kaç litre duvar boyası, tavan boyası ve astar gerekir? Duvar metrekaresini ölçme, etiketteki sarfiyatı okuma ve kova hesabı örnekle anlatıldı.',
  h1: '2+1 Daireye Kaç Kova Boya Gider?',
  lead: 'Boya miktarı dairenin zemin metrekaresine değil, boyanacak duvar yüzeyine ve kovanın üstündeki sarfiyat değerine bağlıdır. İkisini bilince hesap beş dakika sürer.',
  summary: 'Duvar metrekaresini ölçün, etiketteki sarfiyatı okuyun, kaç kova boya ve astar gerektiğini kendiniz hesaplayın.',
  photo: 'kesif-olcum', eyebrow: 'Rehber · Malzeme hesabı',
  job: 'Boya', faqTitle: 'Boya Miktarı Hakkında Sorular',
  waText: 'Merhaba, dairem için boya miktarı ve fiyat hesabı almak istiyorum.',
  jump: [['kisa-cevap', 'Kısa cevap'], ['olcum', 'Duvarı ölçme'], ['sarfiyat', 'Sarfiyat'], ['ornek', 'Örnek hesap'], ['tablo', 'Daire tipleri'], ['artiran', 'Miktarı artıranlar'], ['sss', 'Sorular']],
  photos: {
    'Örnek Hesap: 100 m² 2+1 Daire': ['ic-cephe-boya', 'İki kat uygulamada 100 m² bir daireye yaklaşık üç kova duvar boyası gider.'],
    'Boya Miktarını Artıran 5 Durum': ['renk-secimi', 'Koyu ve canlı renkler çoğu zaman üçüncü kat ister.'],
  },
  content: `
  <h2 id="kisa-cevap">Kısa Cevap</h2>
  <p><strong>Ortalama 100 m² bir 2+1 dairede duvarlar için yaklaşık 45 litre, tavanlar için yaklaşık 17 litre boya gerekir.</strong> Bu da iki kat uygulama için 15 litrelik üç kova duvar boyası ve bir kova tavan boyası demektir. Rakam; tavan yüksekliğine, duvarın emiciliğine, renge ve seçtiğiniz boyanın sarfiyatına göre değişir. Aşağıdaki hesabı kendi dairenize uygulayabilirsiniz.</p>

  <h2 id="olcum">Önce Duvar Metrekaresini Bulun</h2>
  <p>En sık yapılan hata, dairenin tapudaki metrekaresiyle boya almaktır. Boyanan yer zemin değil duvardır ve duvar yüzeyi zemin alanının kabaca 2,5–3 katıdır. Kesin rakam için her odada şunu yapın:</p>
  <ol>
    <li>Odanın çevresini ölçün: dört duvarın uzunluğunu toplayın.</li>
    <li>Çevreyi tavan yüksekliğiyle çarpın. Yeni binalarda yükseklik çoğunlukla 2,6–2,8 metredir; <a href="/adana/seyhan-boya-badana">Seyhan</a>'ın eski apartmanlarında 3 metreye yaklaşabilir.</li>
    <li>Kapı ve pencereleri düşün. Pratik değerler: bir kapı yaklaşık 2 m², standart bir pencere 1,5–2 m².</li>
    <li>Tavanı ayrı yazın: tavan alanı odanın zemin alanına eşittir.</li>
  </ol>
  <p><strong>Örnek oda:</strong> 4 × 5 metrelik bir salonun çevresi 18 metredir. Tavan 2,7 metreyse duvar yüzeyi 18 × 2,7 = 48,6 m² eder. Bir kapı ve bir geniş pencere için 5 m² düşünce boyanacak duvar yaklaşık 44 m², tavan ise 20 m² olur.</p>

  <h2 id="sarfiyat">Kovanın Üstündeki Sarfiyat Değerini Okuyun</h2>
  <p>Her boyanın etiketinde ya da teknik föyünde “1 litre ile tek katta … m²” diye bir değer yazar. Piyasadaki silikonlu iç cephe boyalarında bu değer genellikle 13–20 m² arasındadır. Üreticiler bu rakamın teorik olduğunu, yüzeyin cinsine ve emiciliğine göre değiştiğini de aynı yerde belirtir.</p>
  <p>Uygulamada rulo ve tepside kalan, duvarın emdiği ve rötuşa giden boya nedeniyle etiketteki en iyi değere ulaşılmaz. Bu yüzden hesap yaparken <strong>tek katta litre başına 12 m²</strong> gibi temkinli bir değer almak, işin ortasında boyasız kalmaktan iyidir. Formül basittir:</p>
  <p><strong>Gerekli litre = boyanacak alan (m²) × kat sayısı ÷ litre başına sarfiyat (m²)</strong></p>
  <p>Kilogramla satılan boyalarda dikkatli olun: 20 kg'lık bir kova 20 litre değildir, boya sudan ağır olduğu için hacmi daha azdır. Karşılaştırmayı her zaman etiketteki “boyanabilen alan” üzerinden yapın.</p>

  <h2 id="ornek">Örnek Hesap: 100 m² 2+1 Daire</h2>
  <div class="table-wrap"><table>
    <caption>100 m² 2+1 daire için boya ve astar hesabı (iki kat, litre başına 12 m²)</caption>
    <thead><tr><th scope="col">Kalem</th><th scope="col">Alan</th><th scope="col">Hesap</th><th scope="col">Gereken</th></tr></thead>
    <tbody>
      <tr><th scope="row">Duvar boyası</th><td>270 m²</td><td>270 × 2 ÷ 12</td><td>45 litre → 3 kova (15 L)</td></tr>
      <tr><th scope="row">Tavan boyası</th><td>100 m²</td><td>100 × 2 ÷ 12</td><td>17 litre → 1 kova (15 L) + 2,5 L</td></tr>
      <tr><th scope="row">Astar (gerekiyorsa)</th><td>270 m²</td><td>Tek kat, etiketteki sarfiyata göre</td><td>Ürüne göre değişir</td></tr>
    </tbody>
  </table></div>
  <p>Astar her işte bütün duvarlara gerekmez. Yeni <a href="/hizmetler/alci-siva">saten alçı</a> çekilmiş, tamir görmüş ya da tozuyan yüzeyler mutlaka astarlanır; sağlam ve aynı renge boyanacak duvarlarda çoğu zaman yalnızca tamir yapılan bölgeler astarlanır. Astarlar genellikle suyla inceltildiği için sarfiyatı üründen ürüne çok değişir; miktarı etiketine göre hesaplayın.</p>

  <h2 id="tablo">Daire Tipine Göre Yaklaşık Boya Miktarı</h2>
  <p>Aşağıdaki tablo ortalama alanlar, 2,7 metre tavan, iki kat uygulama ve litre başına 12 m² varsayımıyla hazırlandı. Kendi ölçünüz farklıysa formülü kullanın.</p>
  <div class="table-wrap"><table>
    <caption>Daire tipine göre yaklaşık duvar ve tavan boyası miktarı</caption>
    <thead><tr><th scope="col">Daire tipi</th><th scope="col">Zemin alanı</th><th scope="col">Duvar yüzeyi</th><th scope="col">Duvar boyası</th><th scope="col">Tavan boyası</th></tr></thead>
    <tbody>
      <tr><th scope="row">1+1</th><td>60 m²</td><td>≈ 165 m²</td><td>≈ 28 litre</td><td>≈ 10 litre</td></tr>
      <tr><th scope="row">2+1</th><td>100 m²</td><td>≈ 270 m²</td><td>≈ 45 litre</td><td>≈ 17 litre</td></tr>
      <tr><th scope="row">3+1</th><td>135 m²</td><td>≈ 365 m²</td><td>≈ 61 litre</td><td>≈ 23 litre</td></tr>
      <tr><th scope="row">4+1</th><td>180 m²</td><td>≈ 485 m²</td><td>≈ 81 litre</td><td>≈ 30 litre</td></tr>
    </tbody>
  </table></div>

  <h2 id="artiran">Boya Miktarını Artıran 5 Durum</h2>
  <ul>
    <li><strong>Renk değişimi.</strong> Koyu renkten açığa dönerken ya da kırmızı, sarı gibi örtücülüğü düşük renklerde üçüncü kat gerekebilir; duvar boyası ihtiyacı yarı yarıya artar.</li>
    <li><strong>Emici yüzey.</strong> Astarsız alçı ve çıplak sıva boyayı içer. Astar hem tüketimi düşürür hem rengin dalgalanmasını önler.</li>
    <li><strong>Yüksek tavan.</strong> Tavan 2,7 yerine 3 metreyse duvar yüzeyi yaklaşık yüzde 11 büyür.</li>
    <li><strong>Pürüzlü ve dokulu duvar.</strong> Düz duvara göre belirgin biçimde daha fazla boya tutar.</li>
    <li><strong>Çok renk kullanmak.</strong> Her renk için ayrı kova açılır; küçük ambalajlar litre başına daha pahalıdır ve artan boya çoğalır.</li>
  </ul>

  <h2 id="fazla-eksik">Fazla mı Almalı, Eksik mi?</h2>
  <p>Hesabın üzerine yüzde 10 kadar pay koymak yeterlidir. Renkli boyalarda bu pay önemlidir: makinede renklendirilen boya sonradan yeniden yaptırıldığında ton çok az da olsa farklı çıkabilir. Bu yüzden aynı duvarı iki ayrı karışımla boyamayın; gerekiyorsa kovaları büyük bir kapta birleştirip karıştırın.</p>
  <p>Artan boyayı atmayın. Ağzı sıkıca kapalı, serin ve donmayan bir yerde saklanan su bazlı boya, ileride çıkacak rötuşlar için işe yarar. Kovanın üzerine odanın adını ve tarihi yazın.</p>

  <h2 id="maliyet">Boya Miktarı Maliyeti Nasıl Etkiler?</h2>
  <p>Malzeme, toplam işin yalnızca bir parçasıdır; geri kalanı hazırlık ve işçiliktir. Boş bir 2+1 dairede duvar ve tavan boyası için malzeme ve işçilik dahil tahmini aralığımız <strong>${tl(ikiArtiBir.boya[0])} – ${tl(ikiArtiBir.boya[1])} TL</strong> (${SITE.priceUpdated}). Malzemeyi kendiniz almak isterseniz keşifte gereken boya, astar ve macun miktarını yazılı veriyoruz; teklif yalnızca işçilik üzerinden hazırlanır. Farklı seçenekleri <a href="/fiyatlar#hesaplayici">fiyat hesaplayıcıda</a> deneyebilir, hazırlık adımları için <a href="/hizmetler/boya-badana">boya badana</a> sayfasına bakabilirsiniz.</p>

  <h2 id="kesif">Ölçüyü Biz Alalım</h2>
  <p>Hesapla uğraşmak istemiyorsanız dairenizin tipini ve birkaç fotoğrafını WhatsApp'tan gönderin; tahmini boya miktarını ve fiyat aralığını söyleyelim. Seyhan, Çukurova, Yüreğir ve Sarıçam'da keşif ücretsizdir, duvarlar lazer metreyle ölçülür ve malzeme listesi yazılı verilir.</p>
  ${ctaButtons('Merhaba, dairem için boya miktarı ve fiyat hesabı almak istiyorum.')}`,
  faq: [
    ['15 litrelik bir kova boya kaç metrekare boyar?', 'Etiketteki sarfiyata bağlıdır. Litre başına 12 m² gibi temkinli bir değerle tek katta yaklaşık 180 m², iki kat uygulamada yaklaşık 90 m² duvar boyanır. Kesin değer için kovanın üzerindeki "boyanabilen alan" bilgisine bakın.'],
    ['2+1 daire için kaç kova tavan boyası gerekir?', 'Yaklaşık 100 m² tavanı olan bir 2+1 dairede iki kat için 17 litre civarında tavan boyası gerekir. Bu, 15 litrelik bir kova ve 2,5 litrelik küçük bir ambalaj demektir. Tavan temizse ve tek kat yetiyorsa bir kova yeterli olur.'],
    ['Boyayı sulandırmak tüketimi azaltır mı?', 'Etikette yazan oranın üzerinde sulandırılan boya daha geniş alana yayılır ama örtücülüğü ve silinebilirliği düşer; sonuçta üçüncü kat gerekir. İnceltmeyi yalnızca üreticinin önerdiği oranda yapın.'],
    ['Tek kat boya yeterli olur mu?', 'Aynı renkle yapılan, duvarın temiz olduğu yenilemelerde tek kat bazen yeterli görünür; ancak rulo izleri ve ton farkı kalabilir. Düzgün ve dayanıklı bir sonuç için standart uygulama iki kattır.'],
    ['Artan boya ne kadar süre saklanır?', 'Ağzı sıkıca kapatılmış, donmayan ve doğrudan güneş almayan bir yerde duran su bazlı boya uzun süre kullanılabilir. Açmadan önce karıştırın; kötü koku, topaklanma ya da karışmayan bir ayrışma varsa kullanmayın.'],
  ],
};
