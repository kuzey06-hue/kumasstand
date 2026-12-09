import { AboutPage } from "../../src/site";
import { JsonLd } from "../../src/JsonLd";
import {
  buildBreadcrumbSchema,
  buildOrganizationSchema,
  buildPageMetadata
} from "../../src/seo";

export const metadata = buildPageMetadata({
  title: "Hakkımızda",
  description:
    "KumasStand; fuar, etkinlik, showroom ve mağaza alanları için kumaş stand, kumaş backdrop, kumaş boru stand ve kumaş boru pano sistemleri sunan Ankara merkezli bir markadır.",
  path: "/hakkimizda",
  keywords: ["kumasstand", "kumaş stand ankara", "kumaş boru pano üreticisi", "kumaş backdrop"]
});

export default function Page() {
  return (
    <>
      <JsonLd data={buildOrganizationSchema()} />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Ana Sayfa", path: "/" },
          { name: "Hakkımızda", path: "/hakkimizda" }
        ])}
      />
      <AboutPage />
    </>
  );
}
