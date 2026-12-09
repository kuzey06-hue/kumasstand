import "../src/styles.css";
import { SITE_NAME, SITE_URL, buildPageMetadata } from "../src/seo";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  ...buildPageMetadata({
    title: `Kumaş Stand, Kumaş Backdrop ve Kumaş Boru Pano | ${SITE_NAME}`,
    description:
      "Kumaş stand, kumaş backdrop, kumaş boru stand ve kumaş boru pano sistemleri; fuar, etkinlik ve mağaza alanları için portatif, aletsiz kurulan tanıtım çözümleri.",
    path: "/",
    keywords: [
      "kumaş stand",
      "kumaş backdrop",
      "kumaş boru stand",
      "kumaş boru pano",
      "kumaş örümcek stand",
      "ankara kumaş stand"
    ]
  }),
  title: {
    default: `Kumaş Stand, Kumaş Backdrop ve Kumaş Boru Pano | ${SITE_NAME}`,
    template: `%s | ${SITE_NAME}`
  },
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
