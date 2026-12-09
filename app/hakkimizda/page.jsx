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
    "KumasStand; fuar, etkinlik, showroom ve mağaza alanları için portatif kumaş pano ve kumaş örümcek stand sistemleri sunan Ankara merkezli bir markadır.",
  path: "/hakkimizda",
  keywords: ["kumasstand", "kumaş stand ankara", "kumaş pano üreticisi"]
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
