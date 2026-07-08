import { HomePage } from "../src/site";
import { JsonLd } from "../src/JsonLd";
import {
  buildOrganizationSchema,
  buildPageMetadata,
  buildWebsiteSchema
} from "../src/seo";

export const metadata = buildPageMetadata({
  title: "Kumaş Pano ve Kumaş Örümcek Stand",
  description:
    "Kumaş pano ve kumaş örümcek stand sistemleri için portatif, kurumsal ve teklif odaklı ürün sunumu. Fuar, etkinlik, showroom ve marka alanları için ölçü seçenekleri.",
  path: "/",
  keywords: [
    "kumaş pano",
    "kumaş örümcek stand",
    "kumaş stand sistemleri",
    "fuar stand backdrop",
    "portatif reklam standı"
  ]
});

export default function Page() {
  return (
    <>
      <JsonLd data={buildWebsiteSchema()} />
      <JsonLd data={buildOrganizationSchema()} />
      <HomePage />
    </>
  );
}
