const fs = require('fs');
const path = 'src/site.jsx';
let text = fs.readFileSync(path, 'utf8');
const replaceBlock = (start, end, replacement) => {
  const s = text.indexOf(start);
  if (s === -1) throw new Error('start not found: ' + start);
  const e = text.indexOf(end, s);
  if (e === -1) throw new Error('end not found: ' + end);
  text = text.slice(0, s) + replacement + text.slice(e);
};

replaceBlock('const gallery = [', 'const boruPanoSizes = [', `const gallery = [
  ["/product-images/kumas-boru/85x200cm-gorsel.jpg", "85x200 Kumaş Pano", "Tekli tanıtım noktaları ve mağaza içi kampanya alanları için."],
  ["/product-images/kumas-boru/200x200cm-gorsel.jpg", "200x200 Kumaş Pano", "Backdrop, fuar arkası ve marka fotoğraf alanları için."],
  ["/product-images/kumas-boru/400x230cm-iskelet.jpg", "Kurulum Detayları", "Alüminyum profil, likralı kumaş ve geçmeli sistem detayları."],
  ["/product-images/kumas-boru/600x230cm-gorsel.jpg", "Geniş Kumaş Pano", "Lansman, seminer ve sahne arkası kullanımları için."]
];

`);

replaceBlock('const boruPanoProducts = boruPanoSizes.map((size) => ({', 'const foldedBoruImage = "/product-images/kumas-boru/tum-katlanmis-stand.jpg";', `const boruPanoProducts = boruPanoSizes.map((size) => ({
  slug: size.toLowerCase(),
  size,
  title: \
	displayBoruSize(size) + " Kumaş Pano",
  bag: "Oxford çanta"
}));

const spiderProducts = [
  { slug: "3x1", grid: "3x1", size: "76x228", use: "Tekli tanıtım" },
  { slug: "3x2", grid: "3x2", size: "152x228", use: "Kompakt backdrop" },
  { slug: "3x3", grid: "3x3", size: "228x228", use: "Standart fuar alanı" },
  { slug: "3x4", grid: "3x4", size: "302x228", use: "Etkinlik arka planı" },
  { slug: "3x5", grid: "3x5", size: "378x228", use: "Geniş marka duvarı" },
  { slug: "3x6", grid: "3x6", size: "453x228", use: "Büyük backdrop" }
].map((product) => ({
  ...product,
  title: product.grid + " Kumaş Örümcek Stand",
  bag: "Oxford çanta"
}));

function displayBoruSize(size) {
  return size.replace("H", "");
}

function parseBoruSize(size) {
  const clean = size.replace("H", "");
  const [width = "", height = ""] = clean.split("x");
  return { width, height };
}

export function getBoruPanoProduct(slug = "85x200h") {
  return boruPanoProducts.find((product) => product.slug === slug) || boruPanoProducts[0];
}

export function getSpiderProduct(slug = "3x3") {
  return spiderProducts.find((product) => product.slug === slug) || spiderProducts[2];
}

function formatBoruSize(size) {
  return \
	displayBoruSize(size) + " Oxford çanta";
}

const foldedBoruImage = "/product-images/kumas-boru/tum-katlanmis-stand.jpg";
`);

replaceBlock('const solutionCards = [', 'function getBoruMockupImage(size) {', `const solutionCards = [
  {
    badge: "Popüler",
    count: "85x200",
    title: "Kumaş Pano",
    text: "Likralı kumaş, 25 mm alüminyum profil ve transfer baskı ile pratik tanıtım standı.",
    image: "/product-images/kumas-boru/85x200cm-gorsel.jpg",
    href: "/kumas-boru-pano"
  },
  {
    badge: "Geniş Yüzey",
    count: "200x200",
    title: "Kumaş Örümcek Stand",
    text: "Fuar, etkinlik ve marka backdrop alanları için geniş yüzeyli portatif sistem.",
    image: "/product-images/stand-200-1.jpg",
    href: "/kumas-orumcek-stand"
  },
  {
    count: "Özel",
    title: "Ebat Seçenekleri",
    text: "85x200'den 600x243'e kadar Oxford çantalı kumaş pano ebatları.",
    image: "/product-images/kumas-boru/600x230cm-gorsel.jpg",
    href: "/modeller-olculer"
  },
  {
    count: "5-10 dk",
    title: "Aletsiz Kurulum",
    text: "Geçmeli profil yapısı ve kumaş kılıf sistemiyle hızlı kurulum avantajı.",
    image: "/product-images/kumas-boru/tum-katlanmis-stand.jpg",
    href: "/kumas-boru-pano"
  },
  {
    badge: "Detay",
    count: "25 mm",
    title: "Alüminyum Profil",
    text: "Hafif, demonte ve taşınabilir profil yapısıyla temiz ürün görünümü.",
    image: "/product-images/kumas-boru/400x230cm-iskelet.jpg",
    href: "/kumas-boru-pano"
  },
  {
    count: "Baskı",
    title: "Likralı Kumaş Baskı",
    text: "Gergin yüzey, canlı renk ve kampanya değişiminde yenilenebilir kumaş.",
    image: "/product-images/kumas-boru/300x230cm-gorsel.jpg",
    href: "/kumas-boru-pano"
  }
];

const partnerFeatures = [
  ["Üretici Odak", "Ürün, baskı ve ölçü planlamasını tek akışta yönetiriz."],
  ["Kaliteli Profil", "25 mm alüminyum profil ve geçmeli bağlantı sistemi."],
  ["Ölçü Esnekliği", "85x200, 100x200, 200x200 ve 600x243'e kadar Oxford çantalı ebatlar."],
  ["Aletsiz Kurulum", "Sahada hızlı, pratik ve kolay kurulum avantajı."],
  ["Baskı + Sistem", "Likralı kumaş baskı ve taşıyıcı sistemi birlikte planlarız."],
  ["Hızlı Destek", "Teklif, dosya ve ürün seçimi için WhatsApp üzerinden dönüş."]
];

const featuredProducts = [
  {
    family: "Kumaş Pano",
    name: "85x200 Kumaş Pano",
    sizes: ["85x200", "100x200", "200x200"],
    image: "/product-images/kumas-boru/85x200cm-gorsel.jpg",
    href: "/kumas-boru-pano"
  },
  {
    family: "Kumaş Örümcek Stand",
    name: "3x3 Kumaş Örümcek Stand",
    sizes: ["3x1", "3x3", "3x6"],
    image: "/product-images/stand-200-1.jpg",
    href: "/kumas-orumcek-stand"
  },
  {
    family: "Kumaş Pano",
    name: "Kurulumlu Boru Pano",
    sizes: ["300x215", "243x243", "305x243"],
    image: "/product-images/kumas-boru/300x230cm-gorsel.jpg",
    href: "/kumas-boru-pano"
  },
  {
    family: "Geniş Ebat",
    name: "Geniş Kumaş Backdrop",
    sizes: ["365x243", "400x243", "600x243"],
    image: "/product-images/kumas-boru/600x230cm-gorsel.jpg",
    href: "/modeller-olculer"
  }
];

const processSteps = [
  {
    title: "Tasarımını Gönder",
    text: "Mevcut tasarımını veya brief'ini WhatsApp, e-posta ya da form aracılığıyla paylaş. Ekibimiz kısa sürede baskı ve ürün önerisini netleştirir.",
    points: [
      "AI destekli tasarım önerisi",
      "Ücretsiz mockup önizlemesi",
      "Boyut ve malzeme danışmanlığı",
      "Revizyon hakkı"
    ],
    image: "/product-images/boru-setup-1.png"
  },
  {
    title: "Üretim Başlasın",
    text: "Onay sonrası kumaş baskı, alüminyum profil hazırlığı ve paketleme aynı akışta üretime alınır. Süreç boyunca net teslim tarihi paylaşılır.",
    points: [
      "Transfer baskı üretimi",
      "Profil hazırlığı",
      "Oxford çanta paketleme",
      "2-5 gün üretim planı"
    ],
    image: "/product-images/boru-kurulum.jpg"
  },
  {
    title: "Kurulum veya Teslimat",
    text: "Türkiye geneline gönderim yapılır. İhtiyaca göre yerinde kurulum veya etkinlik öncesi hazır teslim planı oluşturulur.",
    points: [
      "Türkiye geneli kargo",
      "Yerinde kurulum opsiyonu",
      "Etkinlik öncesi teslim planı",
      "Kurulum desteği"
    ],
    image: "/product-images/kumas-boru/300x230cm-iskelet.jpg"
  },
  {
    title: "Tekrar Tekrar Kullan",
    text: "Aynı iskeleti koruyup yalnızca baskını değiştirerek yeni kampanyalara hızlıca uyum sağla. Böylece sistem uzun süre değer üretmeye devam eder.",
    points: [
      "Baskı değişimi kolay",
      "İskelet tekrar kullanılabilir",
      "Farklı etkinliklere uyum",
      "Düşük yenileme maliyeti"
    ],
    image: "/product-images/kumas-boru/tum-katlanmis-stand.jpg"
  }
];

const comparisonCards = [
  {
    title: "Kumaş Pano",
    image: "/product-images/kumas-boru/200x200cm-gorsel.jpg",
    badge: "Modern",
    points: [
      ["ok", "Gergin ve pürüzsüz kumaş yüzey"],
      ["ok", "25 mm hafif alüminyum profil"],
      ["ok", "85x200'den 600x243'e kadar Oxford çantalı ebatlar"],
      ["ok", "Aletsiz, hızlı kurulum"],
      ["ok", "Kumaş baskı sonradan değiştirilebilir"],
      ["ok", "Mağaza, fuar ve lansman için temiz görünüm"]
    ]
  },
  {
    title: "Kumaş Örümcek Stand",
    image: "/product-images/stand-200-1.jpg",
    points: [
      ["ok", "Geniş backdrop alanları için güçlü yüzey"],
      ["ok", "Fuar ve etkinlik arka planlarında etkili"],
      ["warn", "Tekli dar alanlarda boru pano kadar kompakt değildir"],
      ["warn", "Kurulum ve taşıma hacmi modele göre artabilir"],
      ["warn", "Küçük kampanya alanları için fazla büyük kalabilir"],
      ["warn", "Ölçü seçimi kullanım alanına göre daha dikkatli yapılmalıdır"]
    ]
  }
];

const boruSizeRows = [
  ["85x200 Kumaş Pano", "85x200H", "Tekli tanıtım", "Oxford çanta"],
  ["100x200 Kumaş Pano", "100x200H", "Mağaza içi", "Oxford çanta"],
  ["200x200 Kumaş Pano", "200x200H", "Backdrop", "Oxford çanta"],
  ["300x215 Kumaş Pano", "300x215", "Lansman alanı", "Oxford çanta"],
  ["243x243 Kumaş Pano", "243x243H", "Kare backdrop", "Oxford çanta"],
  ["305x243 Kumaş Pano", "305x243H", "Fuar arkası", "Oxford çanta"],
  ["365x243 Kumaş Pano", "365x243H", "Geniş pano", "Oxford çanta"],
  ["400x243 Kumaş Pano", "400x243H", "Sahne arkası", "Oxford çanta"],
  ["500x243 Kumaş Pano", "500x243H", "Kurumsal etkinlik", "Oxford çanta"],
  ["600x243 Kumaş Pano", "600x243H", "Büyük backdrop", "Oxford çanta"]
];

const boruFeatureCards = [
  ["Tool-Free Kurulum", "Hiçbir alet kullanmadan kısa sürede kurulum. Geçmeli profil sistemi ile baskı değişimi pratik ilerler."],
  ["Likralı Kumaş", "Elastik kumaş iskelete kılıf gibi oturur; gergin, pürüzsüz ve profesyonel yüzey sağlar."],
  ["Tekrar Kullanım", "Aynı alüminyum iskelet farklı kampanya dönemlerinde yeni kumaş baskı ile tekrar kullanılabilir."],
  ["Taşıma Çantası", "Demonte yapı ve taşıma çantası ile depo, kargo ve etkinlik transferi kolaydır."],
  ["Transfer Baskı", "Canlı renk, temiz detay ve kumaş yüzeye işleyen kaliteli baskı görünümü."],
  ["Hızlı Üretim", "Baskı dosyası ve ölçü onayından sonra üretim süreci hızlıca planlanır."]
];

const boruUsageCards = [
  ["Fuar & Sergi", "Tekli marka alanı, ürün tanıtımı ve stand arkası destek görseli olarak kullanılır."],
  ["Kurumsal Etkinlik", "Lansman, seminer ve sponsor alanlarında temiz kurumsal sunum sağlar."],
  ["Retail & Mağaza", "AVM, mağaza içi kampanya ve dönemsel promosyon alanları için uygundur."],
  ["Kongre & Konferans", "Kayıt masası, sponsor noktası ve yönlendirme alanlarında profesyonel görünür."]
];

const spiderFeatureCards = [
  ["Katlanır Örümcek Sistem", "Makaslı alüminyum iskelet kısa sürede açılır, kumaş yüzey geniş bir marka arka planı oluşturur."],
  ["Stretch Kumaş Baskı", "Polyester esaslı esnek kumaş süblimasyon baskı ile canlı renk ve pürüzsüz yüzey sağlar."],
  ["Aletsiz Kurulum", "3x3 sistem dahil standart modeller pratik şekilde, genellikle 10-15 dakika içinde kurulabilir."],
  ["Değişebilir Baskı", "İskelet korunur; yeni kampanya veya etkinlik için yalnızca kumaş baskı yenilenebilir."],
  ["Oxford Çanta", "Katlanan gövde ve kumaş baskı taşıma çantasıyla etkinlik alanına kolayca taşınır."],
  ["Yıkanabilir Kumaş", "Kumaş baskı dikkatli kullanımda temizlenebilir, depolama ve tekrar kullanım için uygundur."]
];

const spiderUsageCards = [
  ["Fuar Standı", "Marka arka planı, görüşme alanı ve ürün tanıtım duvarı olarak güçlü görünürlük sağlar."],
  ["Lansman & Etkinlik", "Sahne arkası, basın alanı ve sponsor duvarı gibi geniş yüzey isteyen kurgular için uygundur."],
  ["Seminer & Kongre", "Konuşmacı arkası, kayıt masası ve kurumsal fotoğraf alanlarında düzenli sunum sağlar."],
  ["Showroom", "Kalıcı veya dönemsel kampanya görselleri için geniş, temiz ve tekrar kullanılabilir pano etkisi verir."]
];

const boruSpecs = [
  ["Ürün adı", "85x200 Kumaş Pano"],
  ["Ölçü", "85x200"],
  ["Profil", "25 mm alüminyum profil, geçmeli sistem"],
  ["Kumaş", "Likralı, elastik ve gergin yüzeyli kumaş"],
  ["Baskı", "Transfer baskı / dye-sublimation"],
  ["Baskı alanı", "85 x 200 cm tam yüzey"],
  ["Montaj", "Yaklaşık 5-10 dakika, alet gerektirmez"],
  ["Kurulum", "Tek kişi ile kurulum mümkün"],
  ["Sevkiyat", "Demonte, taşıma çantasıyla"],
  ["Kullanım", "Öncelikle iç mekan kullanımı"],
  ["Dosya", "PDF, AI veya TIFF, minimum 100 DPI önerilir"]
];

const boruAdvantages = [
  ["Pürüzsüz görünüm", "Likralı kumaş iskelete kılıf gibi oturur; kırışıklık ve sarkma görünümünü azaltır."],
  ["Canlı baskı", "Transfer baskı kumaş liflerine işlendiği için yüzey pürüzsüz ve renkler canlı görünür."],
  ["Hafif iskelet", "25 mm alüminyum profil kolay taşınır, önden bakıldığında baskılı yüzey ön planda kalır."],
  ["Yenilenebilir kumaş", "Kampanya değiştiğinde iskelet korunur, yalnızca baskılı kumaş yenilenebilir."]
];

const faqs = [
  ["85x200 kumaş pano ölçüsü nedir?", "85x200 modeli tekli tanıtım alanları için kullanılan Oxford çantalı kumaş pano ölçüsüdür."],
  ["Kurulum ne kadar sürer?", "Geçmeli alüminyum profil sistemiyle ortalama 5-10 dakika içinde kurulabilir."],
  ["Baskı değiştirilebilir mi?", "Evet. İskelet aynı kalır, yeni kampanya için yalnızca kumaş baskı yenilenebilir."],
  ["Dış mekanda kullanılır mı?", "Öncelikli kullanım alanı iç mekandır. Rüzgarsız ve korunaklı dış alanlarda kısa süreli kullanılabilir."],
  ["Hangi dosya formatı gerekir?", "PDF, AI veya TIFF dosyaları önerilir. Baskı için minimum 100 DPI çözünürlük tercih edilir."]
];

const tickerItems = [
  ["Kumaş Pano", "85x200 - 600x243 Oxford çantalı ebatlar"],
  ["Kumaş Örümcek Stand", "Geniş yüzeyli marka backdrop"],
  ["Özel Ebat", "Projeye göre ölçü planlama"],
  ["Likralı Kumaş", "Gergin ve pürüzsüz yüzey"],
  ["Transfer Baskı", "Canlı renk, temiz görünüm"],
  ["Aletsiz Kurulum", "5-10 dakikada hazır"],
  ["Taşıma Çantası", "Demonte ve portatif kullanım"],
  ["Baskı Değişimi", "Aynı iskeletle yeni kampanya"]
];

`);

replaceBlock('function Header() {', 'export function SpiderListingPage() {', text.slice(text.indexOf('function Header() {'), text.indexOf('export function SpiderListingPage() {')));
// no-op placeholder to keep indices stable after earlier replacements

replaceBlock('function Header() {', 'export function HomePage() {', `function Header() {
  return (
    <header className="header">
      <Link className="brand" href="/">
        <span className="brandIcon" />
        <strong>KUMAS<span>STAND</span></strong>
      </Link>
      <nav>
        <div className="navDropdown">
          <Link href="/kumas-boru-pano">Ürünler</Link>
          <div className="dropdownPanel">
            <details className="dropdownAccordion">
              <summary>Kumaş Pano</summary>
              <div className="dropdownGroup">
                <Link className="dropdownTitle" href="/kumas-boru-pano">Tüm Kumaş Panolar</Link>
                <div className="dropdownModels">
                  {boruPanoProducts.map((product) => (
                    <Link href={`/kumas-boru-pano/${product.slug}`} key={product.slug}>
                      {product.title}
                    </Link>
                  ))}
                </div>
              </div>
            </details>
            <details className="dropdownAccordion">
              <summary>Kumaş Örümcek Stand</summary>
              <div className="dropdownGroup">
                <Link className="dropdownTitle" href="/kumas-orumcek-stand">Tüm Örümcek Standlar</Link>
                <div className="dropdownModels">
                  {spiderProducts.map((product) => (
                    <Link href={`/kumas-orumcek-stand/${product.slug}`} key={product.slug}>
                      {product.title}
                    </Link>
                  ))}
                </div>
              </div>
            </details>
          </div>
        </div>
        <Link href="/kumas-orumcek-stand">Hakkımızda</Link>
        <Link href="/modeller-olculer">Modeller ve Ölçüler</Link>
        <Link href="/sss">FAQ</Link>
        <Link href="/mockup-hazirla">Mockup</Link>
        <Link href="/iletisim">İletişim</Link>
      </nav>
      <div className="headerActions">
        <a className="whatsappLink" href={whatsappUrl}>WhatsApp</a>
        <Link className="navCta" href="/iletisim">Teklif Al</Link>
      </div>
      <Link className="mobileQuote" href="/iletisim">Teklif Al</Link>
    </header>
  );
}

export function HomePage() {
`);

replaceBlock('export function HomePage() {', 'export function SpiderListingPage() {', text.slice(text.indexOf('export function HomePage() {'), text.indexOf('export function SpiderListingPage() {')));
// no-op placeholder

replaceBlock('export function HomePage() {', 'export function BoruPanoListingPage() {', `export function HomePage() {
  return (
    <Shell>
      <section className="homeHero">
        <div className="heroInner">
          <p className="heroBadge">Türkiye'nin kumaş stand çözümleri</p>
          <h1>Kumaş Stand <span>Sistemleriyle</span> Markanı Öne Çıkar</h1>
          <p>
            Kur, taşı, yeniden kullan. Profesyonel fuar ve etkinlik alanlarında markanı
            temiz, portatif ve güçlü bir sunumla göster.
          </p>
          <div className="heroButtons">
            <Link className="heroPrimary" href="/iletisim">Teklif Al</Link>
            <Link className="heroSecondary" href="/kumas-boru-pano">Ürünleri İncele</Link>
          </div>
          <div className="heroStats" aria-label="Kısa bilgiler">
            <div><strong>500+</strong><span>Tamamlanan proje</span></div>
            <div><strong>5-10 dk</strong><span>Pratik kurulum</span></div>
            <div><strong>10</strong><span>Boru pano ebatı</span></div>
            <div><strong>%100</strong><span>Tekrar kullanım</span></div>
          </div>
          <div className="heroExplore">Keşfet</div>
        </div>
      </section>
      <Ticker />

      <SolutionsGrid />
      <PartnerSection />
      <FeaturedProducts />
      <ComparisonSection />
      <ProjectQuoteSection />
      <HomeFaqSection />
    </Shell>
  );
}

export function BoruPanoListingPage() {
`);

replaceBlock('export function ModelsPage() {', 'export function MockupPage({ group = "all" }) {', text.slice(text.indexOf('export function ModelsPage() {'), text.indexOf('export function MockupPage({ group = "all" }) {')));
// no-op placeholder

replaceBlock('export function ModelsPage() {', 'export function FaqPage() {', `export function ModelsPage() {
  const models = [
    ...boruPanoSizes.map((size) => [formatBoruSize(size), "Kumaş pano sistemi, Oxford taşıma çantası ile."]),
    ...spiderProducts.map((product) => [product.title + " - " + product.size + " cm", "Kumaş örümcek stand sistemi, Oxford taşıma çantası ile."])
  ];

  return (
    <Shell>
      <section className="pageHead">
        <p className="kicker">Modeller ve ölçüler</p>
        <h1>Standart ölçülerle hızlı başlayın, projeye göre özel üretim planlayın.</h1>
      </section>
      <section className="section modelGrid">
        {models.map(([title, text]) => (
          <article className="modelCard" key={title}>
            <strong>{title}</strong>
            <p>{text}</p>
          </article>
        ))}
      </section>
      <ProcessSection />
      <QuoteBand />
    </Shell>
  );
}

export function FaqPage() {
`);

replaceBlock('export function FaqPage() {', 'export function MockupPage({ group = "all" }) {', `export function FaqPage() {
  return (
    <Shell>
      <section className="pageHead">
        <p className="kicker">FAQ</p>
        <h1>Kumaş stand sistemleri hakkında sık sorulan sorular.</h1>
      </section>
      <FaqBlock />
      <QuoteBand />
    </Shell>
  );
}

export function MockupPage({ group = "all" }) {
`);

replaceBlock('export function ContactPage() {', 'function Benefits() {', text.slice(text.indexOf('export function ContactPage() {'), text.indexOf('function Benefits() {')));
// no-op placeholder

replaceBlock('export function ContactPage() {', 'function ProductCard({ href, image, title, text }) {', `export function ContactPage() {
  return (
    <Shell>
      <section className="section contact">
        <div>
          <p className="kicker">Teklif iste</p>
          <h1>Ölçünüzü ve ürün tercihinizi gönderin.</h1>
          <p>
            Kumaş Pano veya Kumaş Örümcek Stand için ürün tipi, ölçü ve kullanım tarihini paylaşmanız yeterli.
          </p>
          <a className="primary" href={whatsappUrl}>WhatsApp ile Hızlı Teklif</a>
        </div>
        <form className="form">
          <label>Ad Soyad<input placeholder="Adınız" /></label>
          <label>Telefon<input placeholder="+90" /></label>
          <label>Ürün<select defaultValue=""><option value="" disabled>Ürün seçin</option><option>85x200 Kumaş Pano</option><option>200x200 Kumaş Pano</option><option>600x243 Kumaş Pano</option><option>3x3 Kumaş Örümcek Stand</option><option>3x6 Kumaş Örümcek Stand</option><option>Kararsızım</option></select></label>
          <label>Not<textarea rows="5" placeholder="Örn: 300x215 kumaş pano, fuar kullanımı, 2 hafta içinde gerekli" /></label>
          <button type="button">Teklif Talebi Gönder</button>
        </form>
      </section>
    </Shell>
  );
}

function ProductCard({ href, image, title, text }) {
  return (
    <article className="productCard">
      <CleanImage src={image} alt={title} />
      <div>
        <h3>{title}</h3>
        <p>{text}</p>
        <Link href={href}>Detayları Gör</Link>
      </div>
    </article>
  );
}

function Benefits() {
`);

fs.copyFileSync(path, path + '.bak-before-tr-fix');
fs.writeFileSync(path, text, 'utf8');
console.log('patched');
