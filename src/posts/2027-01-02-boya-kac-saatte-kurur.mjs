import { SITE, FLAT_TYPES } from '../site.mjs';
import { ctaButtons, tl } from '../layout.mjs';

const ikiArtiBir = FLAT_TYPES.find((f) => f.id === '2+1');

// Üretici föyündeki katlar arası en kısa bekleme (saat), %50 bağıl nemde, yüzey sıcaklığına göre
const BEKLEME = { 10: 12, 23: 6, 40: 2 };
const kat = BEKLEME[10] / BEKLEME[23]; // 10°C'de süre 23°C'ye göre kaç katı

// Örnek gün: ilk kat 09.00'da bitiyor
const ilkKat = 9;
const saat = (h) => `${String(h).padStart(2, '0')}.00`;
const ikinciIlik = saat(ilkKat + BEKLEME[23]);
const ikinciSoguk = saat(ilkKat + BEKLEME[10]);

export default {
  slug: 'boya-kac-saatte-kurur',
  date: '2027-01-02', dateText: '2 Ocak 2027', read: '6 dakikalık okuma',
  title: 'Boya Kaç Saatte Kurur? Kışın ve Yazın Kuruma Süreleri',
  desc: 'Su bazlı duvar boyası 30 dakikada dokunma kuruluğuna gelir, ikinci kat için 4–6 saat, son kuruma için 24 saat gerekir. Kışın ve yazın süre nasıl değişir?',
  h1: 'Boya Kaç Saatte Kurur?',
  lead: 'Kovanın üzerindeki süre tek bir rakam gibi görünür ama aslında üç ayrı aşamayı anlatır ve ılık, kuru bir oda için verilmiştir. Soğuk ve nemli bir kış gününde aynı boya iki kat daha geç kuruyabilir.',
  summary: 'Duvar boyası kaç saatte kurur, ikinci kat ne zaman atılır, kışın ve yazın kuruma süresi nasıl değişir?',
  photo: 'cukurova-boya', eyebrow: 'Rehber · Kuruma süreleri',
  job: 'Boya', faqTitle: 'Boyanın Kuruma Süresi Hakkında Sorular',
  waText: 'Merhaba, evimi boyatmak istiyorum; işin kaç gün süreceğini ve fiyatını öğrenebilir miyim?',
  jump: [['kisa-cevap', 'Kısa cevap'], ['asamalar', 'Üç aşama'], ['sicaklik', 'Sıcaklık etkisi'], ['kis', 'Kışın'], ['yaz', 'Yazın'], ['yagli', 'Yağlı boya'], ['hizlandirma', 'Hızlandırma'], ['sure', 'İş süresi'], ['sss', 'Sorular']],
  photos: {
    'Kuruma Üç Aşamadır': ['ic-cephe-boya', 'İkinci kat, ilk kat föydeki bekleme süresini doldurduktan sonra atılır.'],
    'Kapı, Pervaz ve Yağlı Boyada Süre Farklıdır': ['kapi-pervaz-boya', 'Kapı ve pervaz boyalarında bekleme süresi ürünün türüne göre değişir.'],
  },
  content: `
  <h2 id="kisa-cevap">Kısa Cevap</h2>
  <p><strong>Su bazlı iç cephe boyası yaklaşık 30 dakikada dokunma kuruluğuna gelir, ikinci kat için ürüne göre 4–6 saat beklenir, son kuruma ise yaklaşık 24 saat sürer.</strong> Bu süreler üretici teknik föylerinde ılık ve kuru bir ortam için verilir. Sıcaklık düştükçe ve havadaki nem arttıkça hepsi uzar: bir üretici föyüne göre 10°C'deki bir duvarda ikinci kat için gereken süre, 23°C'dekinin ${kat} katıdır.</p>

  <h2 id="asamalar">Kuruma Üç Aşamadır</h2>
  <p>“Kurudu mu?” sorusunun cevabı, duvara ne yapacağınıza göre değişir. Föylerde üç ayrı süre yazar:</p>
  <table>
    <thead><tr><th scope="col">Aşama</th><th scope="col">Föylerdeki süre</th><th scope="col">Ne anlama gelir</th></tr></thead>
    <tbody>
      <tr><th scope="row">Dokunma kuruması</th><td>Yaklaşık 30 dakika</td><td>Hafifçe dokunulduğunda ele bulaşmaz; yüzey hâlâ yumuşaktır</td></tr>
      <tr><th scope="row">Katlar arası bekleme</th><td>Ürüne göre 4–6 saat</td><td>İkinci kat bu süre dolmadan atılmaz</td></tr>
      <tr><th scope="row">Son kuruma</th><td>Yaklaşık 24 saat</td><td>Eşya duvara yaslanabilir, tablo asılabilir</td></tr>
    </tbody>
  </table>
  <p>Değerler su bazlı iç cephe boyalarının teknik föylerinden alınmıştır. Markadan markaya fark vardır; incelediğimiz föylerde katlar arası bekleme kiminde 4 saat, kiminde en az 6 saat olarak geçiyor. Esas olan, kullanılan kovanın kendi etiketidir.</p>
  <p>En sık yapılan hata, dokunma kuruluğunu “kurudu” saymaktır. Yüzeyi kurumuş ama altı hâlâ yaş olan boyanın üzerine ikinci kat atılırsa alttaki kat rulonun altında yerinden oynar ve yüzey bozulur.</p>

  <h2 id="sicaklik">Sıcaklık ve Nem Süreyi Nasıl Değiştirir?</h2>
  <p>Su bazlı boya, içindeki suyun havaya karışmasıyla kurur. Hava soğuksa ya da zaten nemle doluysa su duvardan daha yavaş ayrılır. Föylerin neredeyse hepsinde şu not bulunur: yüksek bağıl nemde ve düşük sıcaklıkta kuruma süresi uzar.</p>
  <p>Bunun ne kadar fark ettiğini sıcaklığa göre ayrı ayrı süre veren bir üretici föyünden görebilirsiniz. Değerler %50 bağıl nem içindir:</p>
  <table>
    <thead><tr><th scope="col">Yüzey sıcaklığı</th><th scope="col">İkinci kat için en kısa bekleme</th></tr></thead>
    <tbody>
      <tr><th scope="row">10°C</th><td>${BEKLEME[10]} saat</td></tr>
      <tr><th scope="row">23°C</th><td>${BEKLEME[23]} saat</td></tr>
      <tr><th scope="row">40°C</th><td>${BEKLEME[40]} saat</td></tr>
    </tbody>
  </table>
  <p><strong>Örnek:</strong> İlk kat sabah ${saat(ilkKat)}'da bitti. Oda 23°C ise ${ilkKat} + ${BEKLEME[23]} = ${ilkKat + BEKLEME[23]}, yani ikinci kat ${ikinciIlik}'te atılabilir ve iş aynı gün biter. Duvar 10°C ise ${ilkKat} + ${BEKLEME[10]} = ${ilkKat + BEKLEME[10]}, yani en erken ${ikinciSoguk}; pratikte ikinci kat ertesi sabaha kalır.</p>
  <p>Aynı föy, süreleri hava dolaşımının, boya kalınlığının ve kat sayısının da etkilediğini belirtir. Kalın sürülen boya geç kurur; föylerin boyanın ince katlar hâlinde uygulanmasını istemesinin bir nedeni budur.</p>

  <h2 id="kis">Kışın Boya: Adana'da Nelere Dikkat Edilir?</h2>
  <p>Kışın iç cephe boyası yapılır, yalnızca süre uzar. İncelediğimiz föylerde en düşük uygulama sıcaklığı üründen ürüne +5°C ile +10°C arasında değişiyor ve bu sınır havanın değil, duvarın sıcaklığı için de geçerli.</p>
  <p><a href="https://www.mgm.gov.tr/veridegerlendirme/il-ve-ilceler-istatistik.aspx?k=H&m=ADANA" rel="noopener" target="_blank">Meteoroloji Genel Müdürlüğü verilerine</a> göre Adana'da ocak ayının ortalama sıcaklığı 9,5°C, ortalama en düşük sıcaklığı 5,6°C'dir ve ayın ortalama 10 günü yağışlı geçer. Isıtılan bir evde bu sorun olmaz. Boş, ısıtılmayan bir dairede ya da kuzeye bakan bir odada ise duvarlar gece bu sınırlara yaklaşabilir. Böyle işlerde şunlara dikkat edilir:</p>
  <ul>
    <li>Boya, günün ılık saatlerinde sürülür; son kat akşama bırakılmaz.</li>
    <li>İkinci kat için föydeki süre değil, duvarın gerçekten kuruması beklenir; gerekirse ertesi güne bırakılır.</li>
    <li>Yağışlı günde pencereler ardına kadar açılmaz; nemli havayı içeri almak kurumayı yavaşlatır.</li>
    <li>Duvarın kendisi nemliyse boya hiç kurumadan kabarabilir. Önce <a href="/blog/rutubetli-duvar-nasil-boyanir">rutubetin kaynağı</a> çözülür.</li>
  </ul>

  <h2 id="yaz">Yazın Boya: Hızlı Kuruma Her Zaman İyi Değildir</h2>
  <p>Tablodaki 40°C satırı cazip görünse de föyler uygulama için bir üst sınır da koyar; incelediğimiz föylerde bu sınır +30°C'dir. Adana'da temmuz ve ağustos aylarında ortalama en yüksek sıcaklık 34–35°C'yi bulur. Bu yüzden yazın iç cephe işleri sabah erken başlar, güneş alan odalar günün serin saatlerinde boyanır ve öğle sıcağında ara verilir.</p>
  <p>Yazın katlar arası bekleme kısalır, ama son kuruma için yine bir gün tanımak gerekir. Eşyaları duvara yaslamadan önce acele etmeyin.</p>

  <h2 id="yagli">Kapı, Pervaz ve Yağlı Boyada Süre Farklıdır</h2>
  <p>Duvar boyası için geçerli süreler ahşap ve metal boyalarına uygulanmaz. Su bazlı bir kapı boyasının föyünde dokunma kuruması 30–60 dakika, katlar arası bekleme 4–6 saat, son kuruma yaklaşık 24 saat olarak verilir. Sentetik (solvent bazlı, halk arasında yağlı) boyalarda ise üretici, iki kat arasında bir gün beklenmesini önerir. Kapı ve pervazı yağlı boyayla yaptırıyorsanız iş takvimine bir gün eklenir.</p>
  <p><strong>Güvenlik notu:</strong> Solvent bazlı boyalar kururken koku ve buhar çıkarır. Oda sürekli havalandırılır, ortamda açık alev ve sigara bulundurulmaz, etiketteki uyarılara uyulur. Bebek, hamile ve solunum rahatsızlığı olanlar boya kuruyup koku dağılana kadar o odada kalmamalıdır.</p>

  <h2 id="hizlandirma">Kurumayı Hızlandırmak İçin Ne Yapılır, Ne Yapılmaz?</h2>
  <ol>
    <li><strong>Hava dolaşımı sağlayın.</strong> Kuru havada karşılıklı iki pencereyi aralamak yeterlidir.</li>
    <li><strong>Odayı ılık tutun.</strong> Kaloriferi ya da klimayı normal oda sıcaklığında çalıştırmak, kışın süreyi föydeki değerlere yaklaştırır.</li>
    <li><strong>Isıyı duvara tutmayın.</strong> Isıtıcıyı ya da fanı doğrudan taze boyaya yöneltmek yüzeyin alttan önce kurumasına yol açar.</li>
    <li><strong>Boyayı kalın sürmeyin.</strong> Tek kalın kat, iki ince kattan daha geç kurur.</li>
    <li><strong>Maskeleme bantlarını bekletmeyin.</strong> Föylerde bantların boya biter bitmez çıkarılması istenir; kuruyan boya bantla birlikte kalkabilir.</li>
  </ol>
  <p>Saten alçı ya da macun yapılmış duvarda boyadan önce astarın da kuruması gerekir; föylerde bu süre ürüne göre 12 ile 24 saat arasında verilir. Eşyalı evde hangi odaya ne zaman girileceğini <a href="/blog/esyali-evde-boya-badana-nasil-yapilir">eşyalı evde boya badana</a> yazımızda anlattık.</p>

  <h2 id="sure">Kuruma Süresi İşin Kaç Gün Süreceğini Belirler</h2>
  <p>Bir dairenin boyası, fırçanın duvarda geçirdiği süreden çok katların kurumasını bekleyerek geçer. Boş bir 2+1 dairede <a href="/hizmetler/boya-badana">boya badana işi</a> için tahmini süremiz ${ikiArtiBir.gun}, tahmini fiyat aralığımız ${tl(ikiArtiBir.boya[0])} – ${tl(ikiArtiBir.boya[1])} TL'dir (${SITE.priceUpdated}). Rakamlar tahmini aralıktır; net süre ve tutar keşiften sonra yazılı verilir. Soğuk ve yağışlı haftalarda, saten alçı yapılan ya da yağlı boya istenen işlerde süre uzayabilir. Diğer daire tipleri için <a href="/fiyatlar">fiyatlar sayfasına</a> bakabilirsiniz.</p>
  <p>Taşınma ya da misafir tarihiniz belliyse keşifte söyleyin; takvimi kuruma sürelerini hesaba katarak birlikte çıkaralım. <a href="/adana/cukurova-boya-badana">Çukurova</a>, Seyhan, Yüreğir ve Sarıçam'da keşif ücretsizdir.</p>
  ${ctaButtons('Merhaba, evimi boyatmak istiyorum; işin kaç gün süreceğini ve fiyatını öğrenebilir miyim?')}`,
  faq: [
    ['Duvar boyası kaç saatte kurur?', 'Su bazlı iç cephe boyaları üretici föylerine göre yaklaşık 30 dakikada dokunma kuruluğuna gelir, ikinci kat için ürüne göre 4–6 saat beklenir, son kuruma yaklaşık 24 saat sürer. Soğuk ve nemli havada bu süreler uzar.'],
    ['İkinci kat boya ne zaman atılır?', 'Kovanın etiketindeki katlar arası bekleme süresi dolduktan ve duvar gerçekten kuruduktan sonra. İncelediğimiz föylerde bu süre 4 ile 6 saat arasındadır; bir föye göre 10°C\'deki duvarda 12 saate çıkar.'],
    ['Kışın boya yapılır mı?', 'İç cephede yapılır. Föylerde en düşük uygulama sıcaklığı ürüne göre +5°C ile +10°C arasında verilir; bu sınır duvarın sıcaklığı için de geçerlidir. Isıtılmayan boş dairelerde katlar arasında daha uzun beklenir.'],
    ['Boyadan sonra eşyalar ne zaman yerleştirilir?', 'Odaya dokunma kurumasından sonra girilebilir, ancak eşyaları duvara yaslamak ve tablo asmak için föylerde yaklaşık 24 saat olarak verilen son kuruma süresi beklenmelidir. Nemli ve soğuk havada bir gün daha tanımak güvenlidir.'],
    ['Yağlı boya kaç saatte kurur?', 'Sentetik (solvent bazlı) boyalarda üretici iki kat arasında bir gün beklenmesini önerir. Su bazlı kapı boyalarında ise katlar arası bekleme föylerde 4–6 saat olarak geçer. Kullanılan ürünün etiketi esas alınır.'],
  ],
};
