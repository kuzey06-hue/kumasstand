import { SpiderListingPage } from "../../src/site";
import { JsonLd } from "../../src/JsonLd";
import {
  buildCollectionSchema,
  buildPageMetadata,
  spiderSeoProducts
} from "../../src/seo";

export const metadata = buildPageMetadata({
  title: "Kumaş Örümcek Stand ve Kumaş Backdrop Modelleri",
  description:
    "3x1'den 3x6'ya kumaş örümcek stand modelleri: fuar, lansman ve fotoğraf alanları için katlanır iskeletli, geniş yüzeyli portatif kumaş backdrop sistemleri.",
  path: "/kumas-orumcek-stand",
  image: "/product-images/stand-200-4.jpg",
  keywords: [
    "kumaş örümcek stand",
    "kumaş backdrop",
    "kumaş stand",
    "fuar backdrop",
    "örümcek stand"
  ]
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildCollectionSchema(
          "Kumaş Örümcek Stand ve Kumaş Backdrop Modelleri",
          "Fuar, lansman ve fotoğraf alanları için katlanır iskeletli kumaş backdrop ve kumaş stand sistemleri.",
          spiderSeoProducts,
          "/kumas-orumcek-stand"
        )}
      />
      <SpiderListingPage />
    </>
  );
}
