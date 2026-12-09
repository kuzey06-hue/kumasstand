"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { homeFaqs } from "./seo";

export const whatsappUrl =
  "https://wa.me/905315713333?text=Merhaba%2C%20kumasstand.com%20%C3%BCzerinden%20kuma%C5%9F%20stand%20teklifi%20almak%20istiyorum.";

const heroImages = [
  "/product-images/kumas-boru/85x200cm-gorsel.jpg",
  "/product-images/stand-200-4.jpg",
  "/product-images/kumas-boru/tum-katlanmis-stand.jpg"
];

const boruImages = [
  "/product-images/kumas-boru/85x200cm-gorsel.jpg",
  "/product-images/kumas-boru/200x200cm-gorsel.jpg",
  "/product-images/kumas-boru/400x230cm-gorsel.jpg",
  "/product-images/kumas-boru/tum-katlanmis-stand.jpg"
];

const spiderImages = [
  "/product-images/stand-200-1.jpg",
  "/product-images/stand-200-3.jpg",
  "/product-images/stand-200-4.jpg",
  "/product-images/stand-200-6.jpg"
];

const gallery = [
  ["/product-images/kumas-boru/85x200cm-gorsel.jpg", "85x200 Kumaş Boru Pano", "Tekli tanıtım noktaları ve mağaza içi kampanya alanları için."],
  ["/product-images/kumas-boru/200x200cm-gorsel.jpg", "200x200 Kumaş Boru Pano", "Backdrop, fuar arkası ve marka fotoğraf alanları için."],
  ["/product-images/kumas-boru/400x230cm-iskelet.jpg", "Kurulum Detayları", "Alüminyum profil, likralı kumaş ve geçmeli sistem detayları."],
  ["/product-images/kumas-boru/600x230cm-gorsel.jpg", "Geniş Kumaş Boru Pano", "Lansman, seminer ve sahne arkası kullanımları için."]
];
const boruPanoSizes = [
  "85x200H",
  "100x200H",
  "200x200H",
  "300x215",
  "243x243H",
  "305x243H",
  "365x243H",
  "400x243H",
  "500x243H",
  "600x243H"
];

const boruPanoProducts = boruPanoSizes.map((size) => ({
  slug: size.toLowerCase(),
  size,
  title: `${displayBoruSize(size)} Kumaş Boru Pano`,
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
  title: `${product.grid} Kumaş Örümcek Stand`,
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
  return `${displayBoruSize(size)} Oxford çanta`;
}

const foldedBoruImage = "/product-images/kumas-boru/tum-katlanmis-stand.jpg";

const boruVisualMap = {
  "85x200H": {
    gorsel: "/product-images/kumas-boru/85x200cm-gorsel.jpg",
    iskelet: "/product-images/kumas-boru/85x200cm-iskelet.jpg"
  },
  "100x200H": {
    gorsel: "/product-images/kumas-boru/100x200cm-gorsel.jpg",
    iskelet: "/product-images/kumas-boru/100x200cm-iskelet.jpg"
  },
  "200x200H": {
    gorsel: "/product-images/kumas-boru/200x200cm-gorsel.jpg",
    iskelet: "/product-images/kumas-boru/200x200cm-iskelet.jpg"
  },
  "243x243H": {
    gorsel: "/product-images/kumas-boru/200x200cm-gorsel.jpg",
    iskelet: "/product-images/kumas-boru/200x200cm-iskelet.jpg"
  },
  "300x215": {
    gorsel: "/product-images/kumas-boru/300x215cm-gorsel.jpg",
    iskelet: "/product-images/kumas-boru/300x230cm-iskelet.jpg"
  },
  "305x243H": {
    gorsel: "/product-images/kumas-boru/300x230cm-gorsel.jpg",
    iskelet: "/product-images/kumas-boru/300x230cm-iskelet.jpg"
  },
  "365x243H": {
    gorsel: "/product-images/kumas-boru/400x230cm-gorsel.jpg",
    iskelet: "/product-images/kumas-boru/400x230cm-iskelet.jpg"
  },
  "400x243H": {
    gorsel: "/product-images/kumas-boru/400x230cm-gorsel.jpg",
    iskelet: "/product-images/kumas-boru/400x230cm-iskelet.jpg"
  },
  "500x243H": {
    gorsel: "/product-images/kumas-boru/500x230cm-gorsel.jpg",
    iskelet: "/product-images/kumas-boru/500x230cm-iskelet.jpg"
  },
  "600x243H": {
    gorsel: "/product-images/kumas-boru/600x230cm-gorsel.jpg",
    iskelet: "/product-images/kumas-boru/600x230cm-iskelet.jpg"
  }
};

function getBoruVisuals(size) {
  const visuals = boruVisualMap[size] || boruVisualMap["85x200H"];

  return {
    ...visuals,
    folded: foldedBoruImage,
    gallery: [visuals.gorsel, visuals.iskelet, foldedBoruImage]
  };
}

const solutionCards = [
  {
    badge: "Popüler",
    count: "85x200",
    title: "Kumaş Boru Pano",
    text: "Kumaş boru stand olarak da bilinir: likralı kumaş, 25 mm alüminyum boru ve transfer baskı.",
    image: "/product-images/kumas-boru/85x200cm-gorsel.jpg",
    href: "/kumas-boru-pano"
  },
  {
    badge: "Geniş Yüzey",
    count: "200x200",
    title: "Kumaş Örümcek Stand",
    text: "Fuar, etkinlik ve fotoğraf alanları için geniş yüzeyli portatif kumaş backdrop.",
    image: "/product-images/stand-200-1.jpg",
    href: "/kumas-orumcek-stand"
  },
  {
    count: "Özel",
    title: "Ebat Seçenekleri",
    text: "85x200'den 600x243'e kadar Oxford çantalı kumaş boru pano ebatları.",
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
    family: "Kumaş Boru Pano",
    name: "85x200 Kumaş Boru Pano",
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
    family: "Kumaş Boru Pano",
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
    title: "Kumaş Boru Pano",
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
  ["85x200 Kumaş Boru Pano", "85x200H", "Tekli tanıtım", "Oxford çanta"],
  ["100x200 Kumaş Boru Pano", "100x200H", "Mağaza içi", "Oxford çanta"],
  ["200x200 Kumaş Boru Pano", "200x200H", "Backdrop", "Oxford çanta"],
  ["300x215 Kumaş Boru Pano", "300x215", "Lansman alanı", "Oxford çanta"],
  ["243x243 Kumaş Boru Pano", "243x243H", "Kare backdrop", "Oxford çanta"],
  ["305x243 Kumaş Boru Pano", "305x243H", "Fuar arkası", "Oxford çanta"],
  ["365x243 Kumaş Boru Pano", "365x243H", "Geniş pano", "Oxford çanta"],
  ["400x243 Kumaş Boru Pano", "400x243H", "Sahne arkası", "Oxford çanta"],
  ["500x243 Kumaş Boru Pano", "500x243H", "Kurumsal etkinlik", "Oxford çanta"],
  ["600x243 Kumaş Boru Pano", "600x243H", "Büyük backdrop", "Oxford çanta"]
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
  ["Ürün adı", "85x200 Kumaş Boru Pano"],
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

const faqs = homeFaqs;

const tickerItems = [
  ["Kumaş Boru Pano", "85x200 - 600x243 Oxford çantalı ebatlar"],
  ["Kumaş Backdrop", "Geniş yüzeyli marka arka planı"],
  ["Özel Ebat", "Projeye göre ölçü planlama"],
  ["Likralı Kumaş", "Gergin ve pürüzsüz yüzey"],
  ["Transfer Baskı", "Canlı renk, temiz görünüm"],
  ["Aletsiz Kurulum", "5-10 dakikada hazır"],
  ["Taşıma Çantası", "Demonte ve portatif kullanım"],
  ["Baskı Değişimi", "Aynı iskeletle yeni kampanya"]
];
function getBoruMockupImage(size) {
  if (["85x200H", "100x200H"].includes(size)) return "/product-images/mockup-85.jpg";
  if (["200x200H", "243x243H"].includes(size)) return "/product-images/mockup-200.jpg";
  if (["300x215", "305x243H"].includes(size)) return "/product-images/mockup-300.jpg";
  return "/product-images/mockup-600-reference.jpg";
}

function getBoruMockupSurface(size) {
  if (["85x200H", "100x200H"].includes(size)) return "isImageTall";
  if (["200x200H", "243x243H"].includes(size)) return "isImageSquare";
  if (["300x215", "305x243H"].includes(size)) return "isImageLandscape";
  return "isImageWide";
}

const boruMockupProducts = boruPanoProducts.map((product) => ({
  id: `boru-${product.slug}`,
  title: product.title,
  type: "Kumaş Boru Pano",
  group: "boru",
  image: getBoruMockupImage(product.size),
  surface: getBoruMockupSurface(product.size),
  note: `${displayBoruSize(product.size)} boş kumaş boru pano mockup yüzeyi`
}));

const spiderMockupProducts = spiderProducts.map((product) => ({
  id: `spider-${product.slug}`,
  title: product.title,
  type: "Kumaş Örümcek Stand",
  group: "spider",
  image: "/product-images/stand-200-1.jpg",
  surface: product.slug === "3x6" ? "isPanorama" : "isSpider",
  note: `${product.grid} - ${product.size} cm mockup önizleme`
}));

const mockupProducts = [...boruMockupProducts, ...spiderMockupProducts];

export function Shell({ children }) {
  return (
    <div className="site">
      <Header />
      <main>{children}</main>
      <Footer />
      <MobileBar />
    </div>
  );
}

function Header() {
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
              <summary>Kumaş Boru Pano</summary>
              <div className="dropdownGroup">
                <Link className="dropdownTitle" href="/kumas-boru-pano">Tüm Kumaş Boru Panolar</Link>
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
        <Link href="/hakkimizda">Hakkımızda</Link>
        <Link href="/modeller-olculer">Nasıl Çalışır</Link>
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
  return (
    <Shell>
      <section className="homeHero">
        <div className="heroInner">
          <p className="heroBadge">Kumaş stand · Kumaş backdrop · Kumaş boru pano</p>
          <h1>Kumaş Stand ve <span>Kumaş Backdrop</span> Sistemleri</h1>
          <p>
            Kumaş boru pano, kumaş boru stand ve kumaş örümcek stand modelleriyle fuar, etkinlik
            ve mağaza alanlarında markanı temiz, portatif ve yeniden kullanılabilir bir sunumla göster.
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
  return (
    <Shell>
      <section className="seriesHero">
        <div className="seriesHeroInner">
          <div className="seriesCopy">
            <div className="breadcrumb seriesBreadcrumb">
              <Link href="/">Ana Sayfa</Link>
              <span>›</span>
              <strong>Kumaş Boru Pano</strong>
            </div>
            <p className="darkKicker">En çok tercih edilen kumaş stand serisi</p>
            <h1>Kumaş Boru Pano <span>ve Kumaş Boru Stand</span></h1>
            <p>
              Kumaş boru pano (kumaş boru stand), 25 mm alüminyum boru iskelet üzerine likralı kumaş
              baskının kılıf gibi geçirildiği portatif bir kumaş backdrop sistemidir. Oxford taşıma
              çantasıyla fuar, mağaza, etkinlik ve lansman alanlarında aletsiz kurulur.
            </p>
            <div className="seriesActions">
              <Link href="/iletisim">Teklif Al</Link>
              <a href={whatsappUrl}>WhatsApp</a>
            </div>
          </div>
          <div className="seriesStats">
            <article><strong>10</strong><span>Boyut seçeneği</span></article>
            <article><strong>25 mm</strong><span>Alüminyum profil</span></article>
            <article><strong>5-10 dk</strong><span>Kurulum süresi</span></article>
            <article><strong>%100</strong><span>Tekrar kullanım</span></article>
            <article><strong>Oxford</strong><span>Taşıma çantası</span></article>
            <article><strong>Transfer</strong><span>Kumaş baskı</span></article>
          </div>
        </div>
      </section>

      <section className="sizeShowcase">
        <div className="sizeShowcaseHead">
          <h2>Boyut Seçenekleri</h2>
          <p>İhtiyacınıza en uygun kumaş boru pano ölçüsünü seçin. Tüm modeller baskı ve sistem olarak tekliflendirilebilir.</p>
        </div>
        <div className="listingGrid">
          {boruPanoProducts.map((product) => {
            const { width, height } = parseBoruSize(product.size);
            const visuals = getBoruVisuals(product.size);

            return (
              <article className="listingCard" key={product.slug}>
                <Link href={`/kumas-boru-pano/${product.slug}`} className="listingImage">
                  <span>PRO</span>
                  <img src={visuals.gorsel} alt={product.title} loading="lazy" decoding="async" />
                </Link>
                <div className="listingBody">
                  <small>Kumaş Boru Pano</small>
                  <h3>{product.title}</h3>
                  <p>{width} cm x {height} cm ölçü, Oxford çanta dahil portatif sistem.</p>
                  <div className="listingSpecs">
                    <span>25 mm profil</span>
                    <span>Transfer baskı</span>
                    <span>Tool-free</span>
                    <span>Oxford çanta</span>
                  </div>
                  <div className="listingFooter">
                    <span>Fiyat için teklif alın</span>
                    <Link href={`/kumas-boru-pano/${product.slug}`}>İncele →</Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="seriesInfo">
        <div className="seriesInfoHead">
          <h2>Kumaş Boru Pano Özellikleri</h2>
          <p>Her boyutta aynı pratik kurulum ve temiz kumaş yüzey standardı.</p>
        </div>
        <div className="seriesFeatureGrid">
          {boruFeatureCards.map(([title, text], index) => (
            <article className="seriesFeatureCard" key={title}>
              <span className={`seriesIcon icon-${index + 1}`} />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>

        <div className="seriesInfoHead compact">
          <h2>Kullanım Alanları</h2>
          <p>Kumaş boru pano hangi alanlarda kullanılır?</p>
        </div>
        <div className="seriesUsageGrid">
          {boruUsageCards.map(([title, text], index) => (
            <article className="seriesUsageCard" key={title}>
              <span className={`seriesIcon usage-${index + 1}`} />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>

        <div className="sizeCompareHead centered">
          <h2>Tüm Boyutları Karşılaştır</h2>
          <p>Hangi boyut sizin için doğru? Aşağıdaki tablodan karşılaştırın.</p>
        </div>
        <div className="sizeTableWrap compactTable">
          <table className="sizeTable">
            <thead>
              <tr>
                <th>Model</th>
                <th>Boyut</th>
                <th>Kullanım</th>
                <th>Sistem</th>
                <th>İşlem</th>
              </tr>
            </thead>
            <tbody>
              {boruSizeRows.map((row) => {
                const rowSlug = row[1].toLowerCase();

                return (
                  <tr key={row[0]}>
                    <td>{row[0]}</td>
                    <td>{displayBoruSize(row[1])}</td>
                    <td>{row[2]}</td>
                    <td>{row[3]}</td>
                    <td><Link className="tableLink" href={`/kumas-boru-pano/${rowSlug}`}>İncele</Link></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="detailQuote seriesQuote">
          <h2>Projenize Özel Teklif Alın</h2>
          <p>Baskı dahil, sadece sistem veya toplu ürün ihtiyaçlarınız için hızlı teklif hazırlayalım.</p>
          <div>
            <Link href="/iletisim">Teklif Formu</Link>
            <a href={whatsappUrl}>WhatsApp'tan Yaz</a>
          </div>
        </div>
      </section>
    </Shell>
  );
}

export function SpiderListingPage() {
  const listingImages = [
    "/product-images/stand-200-1.jpg",
    "/product-images/stand-200-3.jpg",
    "/product-images/stand-200-4.jpg",
    "/product-images/stand-200-5.jpg",
    "/product-images/stand-200-6.jpg",
    "/product-images/stand-200-7.jpg"
  ];

  return (
    <Shell>
      <section className="seriesHero spiderSeries">
        <div className="seriesHeroInner">
          <div className="seriesCopy">
            <div className="breadcrumb seriesBreadcrumb">
              <Link href="/">Ana Sayfa</Link>
              <span>›</span>
              <strong>Kumaş Örümcek Stand</strong>
            </div>
            <p className="darkKicker">Taşınabilir kumaş backdrop serisi</p>
            <h1>Kumaş Örümcek Stand <span>ve Kumaş Backdrop</span></h1>
            <p>
              Kumaş örümcek stand; katlanabilir makaslı iskelet, stretch kumaş baskı ve Oxford taşıma
              çantasıyla fuar, lansman, seminer ve kurumsal fotoğraf alanları için geniş yüzeyli bir
              kumaş backdrop ve kumaş stand çözümüdür.
            </p>
            <div className="seriesActions">
              <Link href="/iletisim">Teklif Al</Link>
              <a href={whatsappUrl}>WhatsApp</a>
            </div>
          </div>
          <div className="seriesStats">
            <article><strong>6</strong><span>Model seçeneği</span></article>
            <article><strong>10-15 dk</strong><span>Kurulum süresi</span></article>
            <article><strong>3x6</strong><span>Geniş yüzey</span></article>
            <article><strong>%100</strong><span>Taşınabilir</span></article>
            <article><strong>Oxford</strong><span>Taşıma çantası</span></article>
            <article><strong>Stretch</strong><span>Kumaş baskı</span></article>
          </div>
        </div>
      </section>

      <section className="sizeShowcase spiderListing">
        <div className="sizeShowcaseHead">
          <h2>Boyut Seçenekleri</h2>
          <p>Backdrop alanınız için uygun örümcek stand modelini seçin. Tüm modeller Oxford çanta ile planlanır.</p>
        </div>
        <div className="listingGrid">
          {spiderProducts.map((product, index) => (
            <article className="listingCard" key={product.slug}>
              <Link href={`/kumas-orumcek-stand/${product.slug}`} className="listingImage">
                <span>PRO</span>
                <img src={listingImages[index % listingImages.length]} alt={product.title} loading="lazy" decoding="async" />
              </Link>
              <div className="listingBody">
                <small>Kumaş Örümcek Stand</small>
                <h3>{product.title}</h3>
                <p>{product.size} cm ölçü, geniş marka backdrop alanı için portatif sistem.</p>
                <div className="listingSpecs">
                  <span>Katlanır iskelet</span>
                  <span>Stretch kumaş</span>
                  <span>Aletsiz kurulum</span>
                  <span>Oxford çanta</span>
                </div>
                <div className="listingFooter">
                  <span>Fiyat için teklif alın</span>
                  <Link href={`/kumas-orumcek-stand/${product.slug}`}>İncele →</Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="seriesInfo spiderSeriesInfo">
        <div className="seriesInfoHead">
          <h2>Kumaş Örümcek Stand Özellikleri</h2>
          <p>Geniş yüzey, hızlı kurulum ve tekrar kullanım için tasarlanan portatif backdrop sistemi.</p>
        </div>
        <div className="seriesFeatureGrid">
          {spiderFeatureCards.map(([title, text], index) => (
            <article className="seriesFeatureCard" key={title}>
              <span className={`seriesIcon icon-${index + 1}`} />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>

        <div className="seriesInfoHead compact">
          <h2>Kullanım Alanları</h2>
          <p>Kumaş örümcek stand hangi alanlarda kullanılır?</p>
        </div>
        <div className="seriesUsageGrid">
          {spiderUsageCards.map(([title, text], index) => (
            <article className="seriesUsageCard" key={title}>
              <span className={`seriesIcon usage-${index + 1}`} />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>

        <div className="sizeCompareHead centered">
          <h2>Tüm Boyutları Karşılaştır</h2>
          <p>Hangi örümcek stand modeli sizin alanınıza uygun? Ölçüleri yan yana inceleyin.</p>
        </div>
        <div className="sizeTableWrap compactTable">
          <table className="sizeTable">
            <thead>
              <tr>
                <th>Model</th>
                <th>Boyut</th>
                <th>Kullanım</th>
                <th>Sistem</th>
                <th>İşlem</th>
              </tr>
            </thead>
            <tbody>
              {spiderProducts.map((product) => (
                <tr key={product.slug}>
                  <td>{product.title}</td>
                  <td>{product.size} cm</td>
                  <td>{product.use}</td>
                  <td>{product.bag}</td>
                  <td><Link className="tableLink" href={`/kumas-orumcek-stand/${product.slug}`}>İncele</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="detailQuote seriesQuote">
          <h2>Backdrop Projenize Özel Teklif Alın</h2>
          <p>Fuar, lansman veya etkinlik ölçünüze göre kumaş örümcek stand teklifinizi hazırlayalım.</p>
          <div>
            <Link href="/iletisim">Teklif Formu</Link>
            <a href={whatsappUrl}>WhatsApp'tan Yaz</a>
          </div>
        </div>
      </section>
    </Shell>
  );
}

function SolutionsGrid() {
  return (
    <section className="solutionsSection" id="urunler">
      <div className="solutionsHead">
        <p className="pillKicker">Ürün kategorileri</p>
        <h2>Tüm Kumaş Stand Çözümleri, Tek Odak</h2>
        <p>
          Fuar, etkinlik, mağaza ve kurumsal sunum alanları için kumaş boru pano,
          kumaş örümcek stand ve ölçü seçenekleri.
        </p>
      </div>
      <div className="solutionGrid">
        {solutionCards.map((card) => (
          <article className="solutionCard" key={card.title}>
            <div className="solutionImage">
              {card.badge && <span>{card.badge}</span>}
              <img src={card.image} alt={card.title} loading="lazy" decoding="async" />
            </div>
            <div className="solutionBody">
              <small>{card.count}</small>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
              <Link href={card.href}>İncele →</Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Ticker() {
  const items = [...tickerItems, ...tickerItems];

  return (
    <section className="ticker" aria-label="Ürün avantajları">
      <div className="tickerTrack">
        {items.map(([title, text], index) => (
          <article className="tickerItem" key={`${title}-${index}`}>
            <span className="tickerIcon" />
            <div>
              <strong>{title}</strong>
              <small>{text}</small>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function PartnerSection() {
  return (
    <section className="partnerSection">
      <div className="partnerVisual">
        <img src="/product-images/kumas-boru/tum-katlanmis-stand.jpg" alt="Kumaş boru pano ürün ve kurulum görseli" loading="lazy" decoding="async" />
        <div className="visualCaption">
          <span />
          <div>
            <strong>Kumaş Stand Uzmanlığı</strong>
            <small>Kumaş boru pano, kumaş backdrop ve özel ölçü çözümleri</small>
          </div>
        </div>
      </div>
      <div className="partnerCopy">
        <p className="pillKicker">Neden kumasstand?</p>
        <h2>Sadece ürün değil, <span>doğru stand çözümü</span></h2>
        <p>
          Fuar, etkinlik, showroom ve kurumsal tanıtım alanlarında kullanılacak kumaş stand sistemleri için
          ölçü, baskı, kurulum ve taşıma detaylarını birlikte planlarız.
        </p>
        <div className="partnerGrid">
          {partnerFeatures.map(([title, text]) => (
            <article className="partnerCard" key={title}>
              <span />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedProducts() {
  const featuredRef = useRef(null);

  function scrollFeatured(direction) {
    const track = featuredRef.current;

    if (!track) return;

    const card = track.querySelector(".featuredCard");
    const amount = card ? card.getBoundingClientRect().width + 22 : 320;
    const nextLeft = track.scrollLeft + amount * direction;
    const maxLeft = track.scrollWidth - track.clientWidth - 4;

    track.scrollTo({
      left: direction > 0 && nextLeft >= maxLeft ? maxLeft : Math.max(0, nextLeft),
      behavior: "smooth"
    });
  }

  return (
    <section className="featuredSection">
      <div className="featuredHead">
        <div>
          <p className="darkKicker">Öne çıkan ürünler</p>
          <h2>En Çok Tercih Edilen <span>Sistemler</span></h2>
        </div>
        <div className="featuredArrows">
          <button type="button" onClick={() => scrollFeatured(-1)} aria-label="Öne çıkan ürünlerde geri git">←</button>
          <button type="button" onClick={() => scrollFeatured(1)} aria-label="Öne çıkan ürünlerde ileri git">→</button>
        </div>
      </div>
      <div className="featuredGrid" ref={featuredRef}>
        {featuredProducts.map((product) => (
          <article className="featuredCard" key={product.name}>
            <div className="featuredImage">
              <img src={product.image} alt={product.name} loading="lazy" decoding="async" />
            </div>
            <div className="featuredBody">
              <small>{product.family}</small>
              <h3>{product.name}</h3>
              <div className="sizeChips">
                {product.sizes.map((size) => <span key={size}>{size}</span>)}
              </div>
              <div className="featuredActions">
                <Link href="/iletisim">Teklif Al</Link>
                <Link href={product.href}>Detay</Link>
              </div>
            </div>
          </article>
        ))}
      </div>
      <Link className="allProducts" href="/modeller-olculer">Tüm Ürünleri Gör →</Link>
    </section>
  );
}

function ProcessSection() {
  return (
    <section className="processSection">
      <div className="processIntro">
        <div className="processHead">
          <p className="darkKicker">Süreç</p>
          <h2>Nasıl <span>Çalışır?</span></h2>
          <p>Tasarımını gönder, biz üretelim. 4 basit adımda profesyonel kumaş standın hazır. Kurulum dahil, anahtar teslim çözüm.</p>
        </div>
      </div>

      <div className="processTimeline">
        {processSteps.map((step, index) => (
          <article className={`processStory ${index % 2 === 1 ? "isReverse" : ""}`} key={step.title}>
            <div className="processStoryBody">
              <div className="processStoryMeta">
                <div className="processIcon" aria-hidden="true" />
                <strong>{String(index + 1).padStart(2, "0")}</strong>
              </div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
              <ul className="processChecks">
                {step.points.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="processVisual">
              <img src={step.image} alt={step.title} loading="lazy" decoding="async" />
            </div>
          </article>
        ))}
      </div>

      <div className="whatsappCta">
        <span />
        <div>
          <strong>Hemen başlayalım</strong>
          <small>WhatsApp'tan ölçünü ve ürün ihtiyacını gönder.</small>
        </div>
        <a href={whatsappUrl}>WhatsApp'a Yaz</a>
      </div>
    </section>
  );
}
function ComparisonSection() {
  return (
    <section className="compareSection">
      <div className="compareHead">
        <p className="pillKicker">Karşılaştırma</p>
        <h2>Kumaş Boru Pano vs <span>Kumaş Örümcek Stand</span></h2>
        <p>Hangi sistemin hangi kullanım için daha doğru olduğunu hızlıca görün.</p>
      </div>
      <div className="compareGrid">
        {comparisonCards.map((card, index) => (
          <article className={`compareCard ${index === 0 ? "isPrimary" : ""}`} key={card.title}>
            <div className="compareImage">
              {card.badge && <span>{card.badge}</span>}
              <img src={card.image} alt={card.title} loading="lazy" decoding="async" />
            </div>
            <div className="compareBody">
              <h3>{card.title}</h3>
              <ul>
                {card.points.map(([type, text]) => (
                  <li className={type === "warn" ? "isWarn" : ""} key={text}>{text}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function ProjectQuoteSection() {
  return (
    <section className="projectQuote">
      <div className="projectQuoteInner">
        <p className="darkKicker">Ücretsiz teklif</p>
        <h2>Projene Özel <span>Teklif Al</span></h2>
        <p>Boyut, baskı, kurulum ve teslimat detaylarını konuşalım. Kumaş stand ihtiyacın için hızlı teklif hazırlayalım.</p>
        <div className="projectQuoteActions">
          <Link href="/iletisim">Teklif Formu Doldur</Link>
          <a href={whatsappUrl}>WhatsApp'tan Yaz</a>
        </div>
      </div>
    </section>
  );
}

function HomeFaqSection() {
  return (
    <section className="homeFaqSection">
      <div className="homeFaqHead">
        <p className="pillKicker">SSS</p>
        <h2>Sık Sorulan <span>Sorular</span></h2>
      </div>
      <div className="homeFaqList">
        {faqs.map(([question, answer], index) => (
          <details className="homeFaqItem" key={question} open={index === 0}>
            <summary>
              <strong>{question}</strong>
              <span>{index === 0 ? "×" : "+"}</span>
            </summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function BoruPanoPage({ slug = "85x200h" }) {
  const product = getBoruPanoProduct(slug);
  const visuals = getBoruVisuals(product.size);
  const [selectedImage, setSelectedImage] = useState(visuals.gallery[0]);
  const thumbs = visuals.gallery;

  useEffect(() => {
    setSelectedImage(visuals.gallery[0]);
  }, [visuals.gallery[0]]);

  return (
    <Shell>
      <section className="productDetailPage">
        <div className="breadcrumb">
          <Link href="/">Ana Sayfa</Link>
          <span>›</span>
          <Link href="/kumas-boru-pano">Ürünler</Link>
          <span>›</span>
          <strong>{product.title}</strong>
        </div>
        <div className="productDetailGrid">
          <div className="productMedia">
            <div className="productMainImage">
              <span>{product.title}</span>
              <img src={selectedImage} alt={product.title} />
            </div>
            <div className="productThumbs">
              {thumbs.map((src, index) => (
                <button
                  className={selectedImage === src ? "isActive" : ""}
                  type="button"
                  key={src}
                  onClick={() => setSelectedImage(src)}
                  aria-label={`Ürün görseli ${index + 1}`}
                >
                  <img src={src} alt={`Kumaş boru pano görseli ${index + 1}`} loading="lazy" decoding="async" />
                </button>
              ))}
            </div>
          </div>
          <div className="productInfo">
            <p className="pillKicker">Kumaş boru pano · Kumaş boru stand</p>
            <h1>{product.title}</h1>
            <p className="productLead">
              {product.title} (kumaş boru stand); 25 mm alüminyum boru iskelet üzerine geçirilen
              likralı kumaşa transfer baskı uygulanarak hazırlanan, Oxford taşıma çantalı portatif
              kumaş backdrop ve tanıtım sistemidir.
            </p>
            <div className="productModelNav">
              <strong>Diğer Kumaş Boru Pano Ebatları</strong>
              <div>
                {boruPanoProducts.map((item) => (
                  <Link className={item.slug === product.slug ? "isSelected" : ""} href={`/kumas-boru-pano/${item.slug}`} key={item.slug}>
                    {displayBoruSize(item.size)}
                  </Link>
                ))}
              </div>
            </div>
            <div className="productSpecsGrid">
              <article><i className="specIcon specSize" /><div><span>Boyut</span><strong>{formatBoruSize(product.size)}</strong></div></article>
              <article><i className="specIcon specProfile" /><div><span>Profil</span><strong>25 mm alüminyum</strong></div></article>
              <article><i className="specIcon specPrint" /><div><span>Baskı</span><strong>Transfer baskı</strong></div></article>
              <article><i className="specIcon specSetup" /><div><span>Kurulum</span><strong>5-10 dakika</strong></div></article>
            </div>
            <ul className="productFeatureList">
              <li>Aletsiz geçmeli alüminyum profil sistemi</li>
              <li>Likralı kumaş ile gergin ve pürüzsüz yüzey</li>
              <li>Kumaş baskı sonradan değiştirilebilir</li>
              <li>Demonte taşıma çantasıyla kolay sevkiyat</li>
              <li>85x200'den 600x243'e kadar Oxford çantalı ebat seçenekleri</li>
              <li>Baskı dosyası için PDF, AI veya TIFF formatı önerilir</li>
            </ul>
            <div className="productActions">
              <Link href="/iletisim">Teklif Al</Link>
              <a href={whatsappUrl}>WhatsApp'a Sor</a>
            </div>
            <div className="productTrust">
              <span>Türkiye Geneli Teslimat</span>
              <span>Hızlı Üretim</span>
              <span>Tekrar Kullanım</span>
            </div>
          </div>
        </div>
      </section>

      <BoruProductDetails product={product} />
    </Shell>
  );
}

function BoruProductDetails({ product }) {
  const { width, height } = parseBoruSize(product.size);
  const detailSpecs = [
    ["Boyut", displayBoruSize(product.size)],
    ["Genişlik", `${width} cm`],
    ["Yükseklik", `${height} cm`],
    ["Profil", "25 mm alüminyum"],
    ["Kumaş", "Likralı kumaş"],
    ["Baskı", "Transfer baskı"],
    ["Kurulum", "Tool-free / aletsiz"],
    ["Kullanım", "İç mekan"]
  ];

  return (
    <section className="boruDetails">
      <div className="detailTabsWrap">
        <input type="radio" name="boru-tabs" id="tab-specs" defaultChecked />
        <input type="radio" name="boru-tabs" id="tab-features" />
        <input type="radio" name="boru-tabs" id="tab-usage" />

        <div className="detailTabs">
          <label htmlFor="tab-specs">Teknik Özellikler</label>
          <label htmlFor="tab-features">Özellikler</label>
          <label htmlFor="tab-usage">Kullanım Alanları</label>
        </div>

        <div className="tabPanels">
          <div className="tabPanel specsPanel">
            <div className="detailSpecGrid">
              {detailSpecs.map(([label, value]) => (
                <div key={label}>
                  <span>{label}</span>
                  <strong>{value}</strong>
                </div>
              ))}
            </div>
          </div>

          <div className="tabPanel featuresPanel">
            <div className="detailCardGrid">
              {boruFeatureCards.map(([title, text]) => (
                <article className="detailInfoCard" key={title}>
                  <span />
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="tabPanel usagePanel">
            <div className="usageCardGrid">
              {boruUsageCards.map(([title, text]) => (
                <article className="usageInfoCard" key={title}>
                  <span />
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="sizeCompareHead">
        <h2>Tüm Boyutları Karşılaştır</h2>
        <p>Kumaş boru stand modellerini ölçü ve kullanım amacına göre yan yana inceleyin.</p>
      </div>

      <div className="sizeTableWrap">
        <table className="sizeTable">
          <thead>
            <tr>
              <th>Model</th>
              <th>Boyut</th>
              <th>Kullanım</th>
              <th>Sistem</th>
              <th>İşlem</th>
            </tr>
          </thead>
          <tbody>
            {boruSizeRows.map((row) => {
              const rowSlug = row[1].toLowerCase();
              const isSelected = rowSlug === product.slug;

              return (
              <tr className={isSelected ? "isSelected" : ""} key={row[0]}>
                <td>{row[0]} {isSelected && <small>Seçili</small>}</td>
                <td>{displayBoruSize(row[1])}</td>
                <td>{row[2]}</td>
                <td>{row[3]}</td>
                <td><Link className="tableLink" href={`/kumas-boru-pano/${rowSlug}`}>{isSelected ? "Seçili" : "İncele"}</Link></td>
              </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="detailQuote">
        <h2>{product.title} için Teklif Al</h2>
        <p>Baskı dahil veya sadece sistem olarak ihtiyacınıza göre fiyat hazırlayalım.</p>
        <div>
          <Link href="/iletisim">Teklif Formu</Link>
          <a href={whatsappUrl}>WhatsApp</a>
        </div>
      </div>
    </section>
  );
}

export function SpiderPage({ slug = "3x3" }) {
  const product = getSpiderProduct(slug);
  const [selectedImage, setSelectedImage] = useState(spiderImages[0]);

  return (
    <Shell>
      <section className="productDetailPage">
        <div className="breadcrumb">
          <Link href="/">Ana Sayfa</Link>
          <span>›</span>
          <Link href="/kumas-orumcek-stand">Kumaş Örümcek Stand</Link>
          <span>›</span>
          <strong>{product.title}</strong>
        </div>
        <div className="productDetailGrid">
          <div className="productMedia">
            <div className="productMainImage">
              <span>{product.title}</span>
              <img src={selectedImage} alt={product.title} />
            </div>
            <div className="productThumbs">
              {spiderImages.map((src, index) => (
                <button
                  className={selectedImage === src ? "isActive" : ""}
                  type="button"
                  key={src}
                  onClick={() => setSelectedImage(src)}
                  aria-label={`Örümcek stand görseli ${index + 1}`}
                >
                  <img src={src} alt={`Kumaş örümcek stand görseli ${index + 1}`} loading="lazy" decoding="async" />
                </button>
              ))}
            </div>
          </div>
          <div className="productInfo">
            <p className="pillKicker">Kumaş örümcek stand</p>
            <h1>{product.title}</h1>
            <p className="productLead">
              Kumaş örümcek stand; katlanır makaslı iskelet üzerine geçirilen stretch kumaş baskıyla
              fuar, lansman, seminer ve kurumsal backdrop alanlarında geniş ve profesyonel görünüm sağlar.
            </p>
            <div className="productModelNav">
              <strong>Diğer Kumaş Örümcek Stand Ebatları</strong>
              <div>
                {spiderProducts.map((item) => (
                  <Link className={item.slug === product.slug ? "isSelected" : ""} href={`/kumas-orumcek-stand/${item.slug}`} key={item.slug}>
                    {item.grid}
                  </Link>
                ))}
              </div>
            </div>
            <div className="productSpecsGrid">
              <article><i className="specIcon specSize" /><div><span>Model</span><strong>{product.grid}</strong></div></article>
              <article><i className="specIcon specProfile" /><div><span>Boyut</span><strong>{product.size} cm</strong></div></article>
              <article><i className="specIcon specPrint" /><div><span>Baskı</span><strong>Süblimasyon</strong></div></article>
              <article><i className="specIcon specSetup" /><div><span>Kurulum</span><strong>10-15 dakika</strong></div></article>
            </div>
            <ul className="productFeatureList">
              <li>Katlanır makaslı örümcek iskelet sistemi</li>
              <li>Stretch polyester kumaş ile gergin ve pürüzsüz yüzey</li>
              <li>Süblimasyon baskı ile canlı renk ve net grafik görünümü</li>
              <li>Oxford taşıma çantasıyla portatif sevkiyat</li>
              <li>Baskı sonradan değiştirilebilir ve sistem tekrar kullanılabilir</li>
              <li>Öncelikli kullanım alanı iç mekan fuar ve etkinlik alanlarıdır.</li>
            </ul>
            <div className="productActions">
              <Link href="/iletisim">Teklif Al</Link>
              <a href={whatsappUrl}>WhatsApp'a Sor</a>
            </div>
            <div className="productTrust">
              <span>Oxford Çanta</span>
              <span>Aletsiz Kurulum</span>
              <span>Tekrar Kullanım</span>
            </div>
          </div>
        </div>
      </section>

      <SpiderProductDetails product={product} />
    </Shell>
  );
}

function SpiderProductDetails({ product }) {
  const [width, height] = product.size.split("x");
  const detailSpecs = [
    ["Model", product.grid],
    ["Boyut", `${product.size} cm`],
    ["Genişlik", `${width} cm`],
    ["Yükseklik", `${height} cm`],
    ["Kumaş", "Stretch polyester kumaş"],
    ["Baskı", "Süblimasyon baskı"],
    ["Kurulum", "Tool-free / aletsiz"],
    ["Kullanım", "İç mekan"]
  ];

  return (
    <section className="boruDetails">
      <div className="detailTabsWrap">
        <input type="radio" name="spider-tabs" id="spider-tab-specs" defaultChecked />
        <input type="radio" name="spider-tabs" id="spider-tab-features" />
        <input type="radio" name="spider-tabs" id="spider-tab-usage" />

        <div className="detailTabs">
          <label htmlFor="spider-tab-specs">Teknik Özellikler</label>
          <label htmlFor="spider-tab-features">Özellikler</label>
          <label htmlFor="spider-tab-usage">Kullanım Alanları</label>
        </div>

        <div className="tabPanels">
          <div className="tabPanel specsPanel">
            <div className="detailSpecGrid">
              {detailSpecs.map(([label, value]) => (
                <div key={label}>
                  <span>{label}</span>
                  <strong>{value}</strong>
                </div>
              ))}
            </div>
          </div>

          <div className="tabPanel featuresPanel">
            <div className="detailCardGrid">
              {spiderFeatureCards.map(([title, text]) => (
                <article className="detailInfoCard" key={title}>
                  <span />
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="tabPanel usagePanel">
            <div className="usageCardGrid">
              {spiderUsageCards.map(([title, text]) => (
                <article className="usageInfoCard" key={title}>
                  <span />
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="sizeCompareHead">
        <h2>Tüm Örümcek Stand Boyutları</h2>
        <p>Kumaş örümcek stand modellerini ölçü ve kullanım amacına göre yan yana inceleyin.</p>
      </div>

      <div className="sizeTableWrap">
        <table className="sizeTable">
          <thead>
            <tr>
              <th>Model</th>
              <th>Boyut</th>
              <th>Kullanım</th>
              <th>Sistem</th>
              <th>İşlem</th>
            </tr>
          </thead>
          <tbody>
            {spiderProducts.map((row) => {
              const isSelected = row.slug === product.slug;

              return (
                <tr className={isSelected ? "isSelected" : ""} key={row.slug}>
                  <td>{row.title} {isSelected && <small>Seçili</small>}</td>
                  <td>{row.size} cm</td>
                  <td>{row.use}</td>
                  <td>{row.bag}</td>
                  <td><Link className="tableLink" href={`/kumas-orumcek-stand/${row.slug}`}>{isSelected ? "Seçili" : "İncele"}</Link></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="detailQuote">
        <h2>{product.title} için Teklif Al</h2>
        <p>Baskı dahil veya sadece sistem olarak ihtiyacınıza göre fiyat hazırlayalım.</p>
        <div>
          <Link href="/iletisim">Teklif Formu</Link>
          <a href={whatsappUrl}>WhatsApp</a>
        </div>
      </div>
    </section>
  );
}

export function ModelsPage() {
  const models = [
    ...boruPanoSizes.map((size) => [formatBoruSize(size), "Kumaş boru pano sistemi, Oxford taşıma çantası ile."]),
    ...spiderProducts.map((product) => [`${product.title} - ${product.size} cm`, "Kumaş örümcek stand sistemi, Oxford taşıma çantası ile."])
  ];

  return (
    <Shell>
      <section className="pageHead">
        <p className="kicker">Modeller ve Ölçüler</p>
        <h1>Kumaş boru pano ve kumaş backdrop ölçüleri.</h1>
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

export function AboutPage() {
  return (
    <Shell>
      <section className="pageHead">
        <p className="kicker">Hakkımızda</p>
        <h1>Kumaş stand, kumaş backdrop ve kumaş boru pano sistemleri.</h1>
        <p>
          KumasStand, Ankara merkezli olarak fuar, etkinlik, showroom ve mağaza alanları için portatif
          kumaş stand, kumaş backdrop, kumaş boru stand ve kumaş boru pano sistemleri sunar. Ürünlerimiz
          alüminyum iskelet ve likralı kumaş baskıdan oluşur, aletsiz kurulur ve Oxford taşıma çantasıyla taşınır.
        </p>
      </section>
      <Benefits />
      <ProcessSection />
      <QuoteBand />
    </Shell>
  );
}

export function FaqPage() {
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
  const stageRef = useRef(null);
  const baseRef = useRef(null);
  const surfaceRef = useRef(null);
  const initialGroup = group === "spider" ? "spider" : "boru";
  const [activeGroup, setActiveGroup] = useState(initialGroup);
  const filteredProducts = mockupProducts.filter((product) => product.group === activeGroup);
  const firstProduct = filteredProducts[0] || mockupProducts[0];
  const [selectedId, setSelectedId] = useState(firstProduct.id);
  const [uploadedImage, setUploadedImage] = useState("");
  const [zoom, setZoom] = useState(1);
  const [offsetX, setOffsetX] = useState(0);
  const [offsetY, setOffsetY] = useState(0);
  const selectedProduct = filteredProducts.find((product) => product.id === selectedId) || firstProduct;
  const pageTitle = activeGroup === "spider" ? "Kumaş örümcek stand mockup hazırla." : "Kumaş boru pano mockup hazırla.";
  const pageText = activeGroup === "spider"
    ? "Kumaş örümcek stand modelleri için tasarım görselini yükle, seçilen ölçüde hızlı mockup önizlemesi al."
    : "Kumaş boru pano ölçünü seç, tasarımını yükle ve doğru boş mockup yüzeyi üzerinde önizleme al.";

  function changeGroup(nextGroup) {
    const nextProducts = mockupProducts.filter((product) => product.group === nextGroup);
    setActiveGroup(nextGroup);
    setSelectedId(nextProducts[0]?.id || mockupProducts[0].id);
    setZoom(1);
    setOffsetX(0);
    setOffsetY(0);
  }

  function handleUpload(event) {
    const file = event.target.files?.[0];

    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setUploadedImage(String(reader.result || ""));
      setZoom(1);
      setOffsetX(0);
      setOffsetY(0);
    };
    reader.readAsDataURL(file);
  }

  function drawRoundedRect(context, x, y, width, height, radius, bottomRadius = radius) {
    const safeRadius = Math.min(radius, width / 2, height / 2);
    const safeBottomRadius = Math.min(bottomRadius, width / 2, height / 2);
    context.beginPath();
    context.moveTo(x + safeRadius, y);
    context.lineTo(x + width - safeRadius, y);
    context.quadraticCurveTo(x + width, y, x + width, y + safeRadius);
    context.lineTo(x + width, y + height - safeBottomRadius);
    context.quadraticCurveTo(x + width, y + height, x + width - safeBottomRadius, y + height);
    context.lineTo(x + safeBottomRadius, y + height);
    context.quadraticCurveTo(x, y + height, x, y + height - safeBottomRadius);
    context.lineTo(x, y + safeRadius);
    context.quadraticCurveTo(x, y, x + safeRadius, y);
    context.closePath();
  }

  function drawDesignWatermark(context, x, y, width, height, scale) {
    const watermarkText = "www.kumasstand.com";
    context.save();
    context.rect(x, y, width, height);
    context.clip();
    context.globalAlpha = 0.18;
    context.translate(x + width / 2, y + height / 2);
    context.rotate(-Math.PI / 7);
    context.font = `${15 * scale}px Inter, Arial, sans-serif`;
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillStyle = "#ffffff";
    context.strokeStyle = "rgba(17, 24, 39, 0.22)";
    context.lineWidth = 2 * scale;

    const stepX = 210 * scale;
    const stepY = 92 * scale;
    for (let row = -4; row <= 4; row += 1) {
      for (let col = -4; col <= 4; col += 1) {
        const textX = col * stepX;
        const textY = row * stepY;
        context.strokeText(watermarkText, textX, textY);
        context.fillText(watermarkText, textX, textY);
      }
    }

    context.restore();
  }

  async function handleDownloadMockup() {
    if (!stageRef.current || !baseRef.current || !surfaceRef.current) return;

    const stageRect = stageRef.current.getBoundingClientRect();
    const baseRect = baseRef.current.getBoundingClientRect();
    const surfaceRect = surfaceRef.current.getBoundingClientRect();
    const scale = 2;
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(stageRect.width * scale);
    canvas.height = Math.round(stageRect.height * scale);
    const context = canvas.getContext("2d");

    if (!context) return;

    context.fillStyle = "#f7f8fa";
    context.fillRect(0, 0, canvas.width, canvas.height);

    const drawDomImage = (image, rect) => {
      const x = (rect.left - stageRect.left) * scale;
      const y = (rect.top - stageRect.top) * scale;
      context.drawImage(image, x, y, rect.width * scale, rect.height * scale);
    };

    drawDomImage(baseRef.current, baseRect);

    const surfaceX = (surfaceRect.left - stageRect.left) * scale;
    const surfaceY = (surfaceRect.top - stageRect.top) * scale;
    const surfaceWidth = surfaceRect.width * scale;
    const surfaceHeight = surfaceRect.height * scale;

    context.save();
    drawRoundedRect(context, surfaceX, surfaceY, surfaceWidth, surfaceHeight, selectedProduct.group === "boru" ? 28 * scale : 10 * scale, selectedProduct.group === "boru" ? 3 * scale : 10 * scale);
    context.clip();

    if (uploadedImage) {
      const designImage = new Image();
      designImage.src = uploadedImage;
      await designImage.decode();

      const coverScale = Math.max(surfaceWidth / designImage.naturalWidth, surfaceHeight / designImage.naturalHeight) * zoom;
      const drawWidth = designImage.naturalWidth * coverScale;
      const drawHeight = designImage.naturalHeight * coverScale;
      const drawX = surfaceX + (surfaceWidth - drawWidth) / 2 + offsetX * scale;
      const drawY = surfaceY + (surfaceHeight - drawHeight) / 2 + offsetY * scale;

      context.drawImage(designImage, drawX, drawY, drawWidth, drawHeight);
      drawDesignWatermark(context, surfaceX, surfaceY, surfaceWidth, surfaceHeight, scale);
    } else {
      context.fillStyle = "rgba(255,255,255,0.72)";
      context.fillRect(surfaceX, surfaceY, surfaceWidth, surfaceHeight);
      context.fillStyle = "#111827";
      context.font = `${15 * scale}px Inter, Arial, sans-serif`;
      context.textAlign = "center";
      context.fillText("Tasarım bekleniyor", surfaceX + surfaceWidth / 2, surfaceY + surfaceHeight / 2);
    }

    context.restore();

    const link = document.createElement("a");
    link.download = `${selectedProduct.slug || selectedProduct.id}-mockup.jpg`;
    link.href = canvas.toDataURL("image/jpeg", 0.92);
    link.click();
  }

  const quoteText = encodeURIComponent(
    `Merhaba, ${selectedProduct.title} için mockup üzerinden teklif almak istiyorum. Tasarımımı yükledim, detayları paylaşmak isterim.`
  );

  return (
    <Shell>
      <section className="mockupPage">
        <div className="mockupIntro">
          <p className="pillKicker">Mockup hazırla</p>
          <h1>{pageTitle}</h1>
          <p>{pageText}</p>
          <div className="mockupCategoryLinks">
            <button className={activeGroup === "boru" ? "isActive" : ""} type="button" onClick={() => changeGroup("boru")}>Kumaş Boru Pano</button>
            <button className={activeGroup === "spider" ? "isActive" : ""} type="button" onClick={() => changeGroup("spider")}>Kumaş Örümcek Stand</button>
          </div>
        </div>

        <div className="mockupWorkspace">
          <aside className="mockupControls">
            <div className="uploadBox">
              <input id="mockup-file" type="file" accept="image/png,image/jpeg,image/webp" onChange={handleUpload} />
              <label htmlFor="mockup-file">
                <strong>Tasarımını Yükle</strong>
                <span>PNG, JPG veya WEBP</span>
              </label>
            </div>

            <div className="controlBlock">
              <strong>Ürün Seç</strong>
              <div className="mockupProductList">
                {filteredProducts.map((product) => (
                  <button
                    className={product.id === selectedProduct.id ? "isActive" : ""}
                    type="button"
                    key={product.id}
                    onClick={() => setSelectedId(product.id)}
                  >
                    <span>{product.type}</span>
                    {product.title}
                  </button>
                ))}
              </div>
            </div>

            <div className="mockupActions">
              <a href={`https://wa.me/905315713333?text=${quoteText}`}>WhatsApp'tan Teklif Al</a>
              <Link href="/iletisim">Teklif Formuna Git</Link>
              <button type="button" onClick={handleDownloadMockup}>Mockup JPG İndir</button>
            </div>
          </aside>

          <div className="mockupPreviewPanel">
            <div className="mockupPreviewHead">
              <div>
                <span>{selectedProduct.type}</span>
                <h2>{selectedProduct.title}</h2>
              </div>
              <small>{selectedProduct.note}</small>
            </div>
            <div className={`mockupStage ${selectedProduct.surface}`} ref={stageRef}>
              <img className="mockupBase" src={selectedProduct.image} alt={selectedProduct.title} ref={baseRef} />
              <div className="mockupSurface" ref={surfaceRef}>
                {uploadedImage ? (
                  <img
                    src={uploadedImage}
                    alt="Yüklenen tasarım mockup önizlemesi"
                    style={{
                      transform: `translate(${offsetX}px, ${offsetY}px) scale(${zoom})`
                    }}
                  />
                ) : (
                  <div className="mockupPlaceholder">
                    <strong>Tasarım bekleniyor</strong>
                    <span>Yüklediğiniz görsel burada ürün yüzeyine oturur.</span>
                  </div>
                )}
              </div>
            </div>
            <div className="mockupInlineControls">
              <strong>Görsel Ayarı</strong>
              <div>
                <label>Yakınlaştır
                  <input type="range" min="0.5" max="2.2" step="0.05" value={zoom} onChange={(event) => setZoom(Number(event.target.value))} />
                </label>
                <label>Yatay konum
                  <input type="range" min="-80" max="80" step="1" value={offsetX} onChange={(event) => setOffsetX(Number(event.target.value))} />
                </label>
                <label>Dikey konum
                  <input type="range" min="-80" max="80" step="1" value={offsetY} onChange={(event) => setOffsetY(Number(event.target.value))} />
                </label>
              </div>
            </div>
            <div className="mockupNote">
              <strong>Not:</strong> Bu önizleme hızlı karar ve teklif hazırlığı içindir. Baskı öncesi net yerleşim için tasarım dosyası ayrıca kontrol edilir.
            </div>
          </div>
        </div>
      </section>
    </Shell>
  );
}

export function ContactPage() {
  return (
    <Shell>
      <section className="section contact">
        <div>
          <p className="kicker">Teklif iste</p>
          <h1>Ölçünüzü ve ürün tercihinizi gönderin.</h1>
          <p>
            Kumaş Boru Pano veya Kumaş Örümcek Stand için ürün tipi, ölçü ve kullanım tarihini paylaşmanız yeterli.
          </p>
          <a className="primary" href={whatsappUrl}>WhatsApp ile Hızlı Teklif</a>
        </div>
        <form className="form">
          <label>Ad Soyad<input placeholder="Adınız" /></label>
          <label>Telefon<input placeholder="+90" /></label>
          <label>Ürün<select defaultValue=""><option value="" disabled>Ürün seçin</option><option>85x200 Kumaş Boru Pano</option><option>200x200 Kumaş Boru Pano</option><option>600x243 Kumaş Boru Pano</option><option>3x3 Kumaş Örümcek Stand</option><option>3x6 Kumaş Örümcek Stand</option><option>Kararsızım</option></select></label>
          <label>Not<textarea rows="5" placeholder="Örn: 300x215 kumaş boru pano, fuar kullanımı, 2 hafta içinde gerekli" /></label>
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
  const items = [
    ["Hafif ve portatif", "Taşıma, depolama ve kurulum süreçlerini kolaylaştırır."],
    ["Hızlı kurulum", "Etkinlik günü pratik, sade ve zaman kazandıran bir kullanım sunar."],
    ["Değişebilir baskı", "Aynı iskelet farklı kampanyalarda yeni kumaş baskıyla kullanılabilir."],
    ["Profesyonel görünüm", "Kumaş yüzey, markayı temiz ve modern bir arka planla gösterir."]
  ];

  return (
    <section className="section soft">
      <SectionTitle
        kicker="Neden kumaş stand?"
        title="Pratik kullanım ve premium görsel etki aynı üründe."
        text="Kumaş stand sistemleri özellikle etkinlik, fuar ve kurumsal sunum alanlarında hızlı karar verdiren, temiz bir çözüm sunar."
      />
      <div className="cards4">
        {items.map(([title, text]) => (
          <article className="infoCard" key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Gallery() {
  return (
    <section className="section">
      <SectionTitle
        kicker="Görseller"
        title="Ürünü doğrudan gösteren temiz galeri."
        text="Görsellerin üzerinde ikon veya metin bindirmesi yok; ürün fotoğrafları sade şekilde sunulur."
      />
      <div className="gallery">
        {gallery.map(([image, title, text]) => (
          <article className="galleryItem" key={image}>
            <CleanImage src={image} alt={title} />
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function FaqBlock() {
  return (
    <section className="section">
      <SectionTitle kicker="FAQ" title="Karar vermeden önce net cevaplar." />
      <div className="faq">
        {faqs.map(([q, a]) => (
          <article key={q}>
            <h3>{q}</h3>
            <p>{a}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function QuoteBand({ product = "kumaş stand sistemi" }) {
  return (
    <section className="quote">
      <div>
        <p className="kicker">Hızlı teklif</p>
        <h2>Ölçünüzü gönderin, {product} için net teklif alın.</h2>
        <p>Ürün tipi, yaklaşık ölçü ve kullanım tarihini paylaşmanız yeterli.</p>
      </div>
      <div className="actions">
        <Link className="primary" href="/iletisim">Teklif Formu</Link>
        <a className="secondary" href={whatsappUrl}>WhatsApp</a>
      </div>
    </section>
  );
}

function SectionTitle({ kicker, title, text }) {
  return (
    <div className="sectionTitle">
      {kicker && <p className="kicker">{kicker}</p>}
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

function ImageCollage({ images }) {
  return (
    <div className="collage">
      {images.map((src, index) => (
        <CleanImage key={src} src={src} alt={`Kumaş stand görseli ${index + 1}`} />
      ))}
    </div>
  );
}

function CleanImage({ src, alt }) {
  return (
    <figure className="imageBox">
      <img src={src} alt={alt} loading="lazy" decoding="async" />
    </figure>
  );
}

function SpecTable({ items }) {
  return (
    <div className="specs">
      {items.map(([label, value]) => (
        <div key={label}>
          <span>{label}</span>
          <strong>{value}</strong>
        </div>
      ))}
    </div>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div>
        <Link className="brand" href="/"><span className="brandIcon" /><strong>KUMAS<span>STAND</span></strong></Link>
        <p>Kumaş boru pano ve kumaş örümcek stand sistemlerinde uzman, portatif display çözümleri.</p>
        <a className="footerWhatsapp" href={whatsappUrl}>WhatsApp'a Yaz</a>
      </div>
      <div>
        <h3>Ürünler</h3>
        <Link href="/kumas-boru-pano">Kumaş Boru Pano</Link>
        <Link href="/kumas-orumcek-stand">Kumaş Örümcek Stand</Link>
        <Link href="/kumas-boru-pano/85x200h">85x200 Kumaş Boru Pano</Link>
        <Link href="/kumas-orumcek-stand/3x3">3x3 Kumaş Örümcek Stand</Link>
        <Link href="/kumas-orumcek-stand/3x6">3x6 Kumaş Örümcek Stand</Link>
      </div>
      <div>
        <h3>Hızlı Linkler</h3>
        <Link href="/">Ana Sayfa</Link>
        <Link href="/kumas-boru-pano">Ürünler</Link>
        <Link href="/hakkimizda">Hakkımızda</Link>
        <Link href="/modeller-olculer">Nasıl Çalışır</Link>
        <Link href="/sss">SSS</Link>
        <Link href="/iletisim">İletişim</Link>
      </div>
      <div>
        <h3>İletişim</h3>
        <p>Zübeyde Hanım Mah. Kazım Karabekir Cad. No:91/89 Altındağ / ANKARA</p>
        <a href="tel:+905315713333">0531 571 33 33</a>
        <a href="tel:+903126667224">0312 666 72 24</a>
        <a href="mailto:info@kumasstand.com">info@kumasstand.com</a>
        <p>Pzt-Cum 09:00-18:00</p>
      </div>
    </footer>
  );
}

function MobileBar() {
  return (
    <div className="mobileBar">
      <a href={whatsappUrl}>WhatsApp</a>
      <Link href="/iletisim">Teklif Al</Link>
    </div>
  );
}














