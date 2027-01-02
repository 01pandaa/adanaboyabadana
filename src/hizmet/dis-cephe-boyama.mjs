import { SITE, UNIT_PRICES } from '../site.mjs';
import { ctaButtons } from '../layout.mjs';
const cephe = UNIT_PRICES.find(([ad]) => ad.startsWith('Dış cephe'))[2];

export default {
  slug: 'dis-cephe-boyama', name: 'Dış Cephe Boyama', updated: '2027-01-02',
  title: 'Adana Dış Cephe Boyama | Apartman, Villa, Müstakil Ev',
  desc: 'Adana\'da apartman, villa ve müstakil ev dış cephe boyama: çatlak tamiri, astar, iki kat boya, iskele ve fiyatı belirleyen kalemler. Ücretsiz keşif.',
  h1: 'Adana Dış Cephe Boyama',
  lead: 'Apartman, villa ve müstakil evlerde çatlak tamirinden son kata kadar dış cephe boyası. Kapsam ve fiyat, cephe yerinde görüldükten sonra kalem kalem yazılır.',
  photo: 'dis-cephe-boya', design: 'kart', theme: 'saricam', eyebrow: 'Apartman · Villa · Müstakil ev',
  job: 'Boya', faqTitle: 'Dış Cephe Boyama Hakkında Sorular', layout: 'zigzag',
  waText: 'Merhaba, binamın dış cephesini boyatmak istiyorum. Keşif ve fiyat alabilir miyim?',
  jump: [['ne-zaman-gerekir', 'Ne zaman gerekir?'], ['uygulama', 'Uygulama sırası'], ['boya-secimi', 'Boya seçimi'], ['mevsim', 'Uygun hava'], ['iskele', 'İskele ve güvenlik'], ['apartman', 'Apartman kararı'], ['fiyat', 'Fiyat'], ['sss', 'Sorular']],
  photos: {
    'Dış Cephe Ne Zaman Boyanmalı?': ['saricam-villa', 'Villa ve dubleks cephelerinde çalışma yüksekliği, iskele ihtiyacını belirler.'],
    'Uygulama Sırası': ['kara-siva', 'Boşalan sıva yenilenmeden astara geçilmez.'],
  },
  content: `
  <h2 id="ne-zaman-gerekir">Dış Cephe Ne Zaman Boyanmalı?</h2>
  <p>Cephe boyasının işi yalnızca görüntü değildir; sıvayı yağmurdan korur. Şu belirtiler yenileme zamanının geldiğini gösterir:</p>
  <ul>
    <li><strong>Tebeşirleşme:</strong> Elinizi sürdüğünüzde parmağınıza toz bulaşır; boyanın bağlayıcısı güneşten yıpranmıştır.</li>
    <li><strong>Çatlak ve kabarma:</strong> Su sıvanın arkasına geçmeye başlamıştır.</li>
    <li><strong>İç duvarda yağmurdan sonra büyüyen leke:</strong> Sorun büyük olasılıkla cepheden gelir. Ayırt etmek için <a href="/blog/rutubetli-duvar-nasil-boyanir">rutubetli duvar rehberimize</a> bakabilirsiniz.</li>
    <li><strong>Yosun ve kararma:</strong> Gölgede kalan ve geç kuruyan yüzeylerde görülür.</li>
  </ul>

  <h2 id="uygulama">Uygulama Sırası</h2>
  <ol>
    <li><strong>Cephe kontrolü:</strong> Yüzey elle ve vurularak yoklanır, boş ses veren sıva işaretlenir.</li>
    <li><strong>Kazıma ve temizlik:</strong> Gevşek boya, toz ve yosun alınır.</li>
    <li><strong>Tamir:</strong> Çatlaklar açılıp dış cepheye uygun malzemeyle doldurulur, dökülen <a href="/hizmetler/alci-siva">sıva yenilenir</a>.</li>
    <li><strong>Koruma:</strong> Pencere, kapı, klima ve zemin örtülür.</li>
    <li><strong>Astar:</strong> Dış cephe astarı emiciliği eşitler ve boyanın tutunmasını sağlar.</li>
    <li><strong>Son kat:</strong> Dış cephe boyası iki kat uygulanır; katlar arasında föydeki süre beklenir.</li>
  </ol>
  <p>Yeni sıva üzerine hemen boya atılmaz. Üretici föyleri yeni sıvalı yüzeylerde yaklaşık dört hafta beklenmesini ister (<a href="https://res.cloudinary.com/filli-boya-kurumsal-web-sitesi/image/upload/v1773645396/FAWORI/Tempo_Akrilik_Dis_Cephe_Boyasi_TDS_d5eb731fe7.pdf" target="_blank" rel="noopener">örnek teknik föy</a>).</p>

  <h2 id="boya-secimi">Akrilik mi, Silikonlu mu?</h2>
  <div class="table-wrap"><table>
    <caption>Dış cephe boyası türleri</caption>
    <thead><tr><th scope="col">Tür</th><th scope="col">Öne çıkan yönü</th><th scope="col">Nerede düşünülür?</th></tr></thead>
    <tbody>
      <tr><th scope="row">Akrilik</th><td>Ekonomik, renk seçeneği geniş</td><td>Korunaklı, az yağmur alan cepheler</td></tr>
      <tr><th scope="row">Silikonlu</th><td>Suyu iter, duvarın buharını geçirir</td><td>Yağmur alan cepheler, nem geçmişi olan duvarlar</td></tr>
      <tr><th scope="row">Dokulu (grenli)</th><td>Küçük yüzey kusurlarını gizler</td><td>Dalgalı ya da çok tamir görmüş cepheler</td></tr>
    </tbody>
  </table></div>
  <p>Cephede daha önce kullanılan boya da seçimi etkiler. Bu yüzden ürün, keşifte yüzeye bakıldıktan sonra önerilir.</p>

  <h2 id="mevsim">Adana'da Uygun Hava ve Saat</h2>
  <p>Üretici föylerinde dış cephe boyası için istenen yüzey sıcaklığı genellikle 5 ile 30°C arasındadır. Doğrudan güneş altında, kuvvetli rüzgârda ve yağış beklenirken uygulama önerilmez. Katlar arasında çoğu üründe 6–8 saat beklenir.</p>
  <p>Adana için bu şu anlama gelir: ilkbahar ve sonbahar en rahat dönemdir. Yazın gölgede kalan cepheyi izleyerek sabah erken ve ikindi sonrası çalışılır. Kışın ise arka arkaya kuru günler kollanır; aralık ve ocak en yağışlı aylar olduğundan takvim esnek tutulur.</p>

  <h2 id="iskele">İskele ve Güvenlik</h2>
  <p>Tek katlı bir evde seyyar iskele yetebilir, çok katlı binada cephe iskelesi ya da platform gerekir. Yüksekte çalışma; korkuluk, emniyet kemeri ve iskelenin eğitimli kişilerce kurulmasını gerektirir. Teklif alırken iskelenin fiyata dahil olup olmadığını ve kimin kuracağını yazılı isteyin. Dış cepheyi merdivenle kendiniz boyamaya kalkmayın.</p>

  <h2 id="apartman">Apartmanlarda Karar Süreci</h2>
  <p>Apartman cephesi ortak alandır; boya kararı ve renk değişikliği yönetim üzerinden alınır. Toplantıdan önce elinizde şu bilgiler olursa karar hızlanır:</p>
  <ul>
    <li>Cephe alanı ve tamir gereken bölgelerin listesi</li>
    <li>Boya, tamir ve iskelenin ayrı ayrı yazıldığı teklif</li>
    <li>Ürün adı, kat sayısı ve renk kodu</li>
    <li>Tahmini başlangıç tarihi ve hava koşullarına göre erteleme şartı</li>
  </ul>
  <p>Gereken çoğunluk ve masrafın paylaşımı için yönetim planına bakın; anlaşmazlıkta hukuki destek alın.</p>

  <h2 id="fiyat">Dış Cephe Boyama Fiyatı</h2>
  <p>Dış cephe boyası için tahmini aralığımız iskele hariç metrekarede <strong>${cephe}</strong> (${SITE.priceUpdated}). Farkı en çok tamir miktarı, kat yüksekliği, boya türü ve binaya erişim yaratır. Diğer kalemler <a href="/fiyatlar#birim">birim fiyatlar</a> bölümündedir; kesin rakam keşiften sonra yazılı verilir.</p>
  <p>Bölgenize göre ayrıntılar için <a href="/adana/saricam-boya-badana">Sarıçam</a> ve <a href="/adana/yuregir-boya-badana">Yüreğir</a> sayfalarında müstakil evlere ayrılmış bölümler var.</p>
  ${ctaButtons('Merhaba, binamın dış cephesi için keşif istiyorum. Fotoğraf gönderebilirim.')}`,
  faq: [
    ['Dış cephe boyası kışın yapılır mı?', 'Yüzey sıcaklığı 5 derecenin üzerindeyse ve arka arkaya kuru günler bekleniyorsa yapılabilir. Yağmur, çiğ ya da don riski varsa ertelenir; ıslak cepheye boya atılmaz.'],
    ['Dış cephe boyası kaç günde biter?', 'Binanın büyüklüğüne, tamir miktarına ve havaya bağlıdır. Astar ve iki kat boya arasındaki beklemeler nedeniyle küçük bir müstakil evde bile birkaç gün gerekir. Takvim teklifte yazılır.'],
    ['Eski boyanın üzerine boyanır mı?', 'Sağlam tutunan eski boya temizlenip astarlandıktan sonra boyanabilir. Kabaran, tozuyan ya da dökülen bölümler önce kazınır; yoksa yeni boya eskisiyle birlikte kalkar.'],
    ['Yalnızca tek cephe boyatılabilir mi?', 'Evet, yağmur alan tek cephe ya da zarar gören bölüm boyanabilir. Ancak eski boya solduğu için renk farkı görülebilir; geçişin bina köşesinde bitirilmesi farkı azaltır.'],
    ['İskele fiyata dahil mi?', 'Sitedeki metrekare aralığı iskele hariçtir. İskele ya da platform bedeli binanın yüksekliğine ve çevresine göre değişir, teklifte ayrı satır olarak yazılır.'],
  ],
};
