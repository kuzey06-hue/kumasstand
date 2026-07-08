import "../src/styles.css";
import { SITE_NAME, SITE_URL, buildPageMetadata } from "../src/seo";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | Kumaş Pano ve Kumaş Örümcek Stand`,
    template: `%s | ${SITE_NAME}`
  },
  applicationName: SITE_NAME,
  ...buildPageMetadata({
    title: `${SITE_NAME} | Kumaş Pano ve Kumaş Örümcek Stand`,
    description:
      "Kumaş pano ve kumaş örümcek stand çözümleri için portatif, hafif, aletsiz kurulan ve etkinlik odaklı profesyonel tanıtım sistemleri.",
    path: "/",
    keywords: [
      "kumaş pano",
      "kumaş örümcek stand",
      "portatif stand",
      "fuar backdrop",
      "boru pano",
      "ankara kumaş stand"
    ]
  }),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1
    }
  },
  category: "business",
  icons: {
    icon: "/favicon.ico"
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr-TR">
      <body>{children}</body>
    </html>
  );
}
