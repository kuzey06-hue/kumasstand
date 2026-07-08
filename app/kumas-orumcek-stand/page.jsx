import { SpiderListingPage } from "../../src/site";
import { JsonLd } from "../../src/JsonLd";
import {
  buildCollectionSchema,
  buildPageMetadata,
  spiderSeoProducts
} from "../../src/seo";

export const metadata = buildPageMetadata({
  title: "Kumaş Örümcek Stand Modelleri",
  description:
    "3x1, 3x2, 3x3, 3x4, 3x5 ve 3x6 kumaş örümcek stand modellerini inceleyin. Fuar, etkinlik ve backdrop kullanımına uygun portatif sistemler.",
  path: "/kumas-orumcek-stand",
  image: "/product-images/stand-200-4.jpg",
  keywords: [
    "kumaş örümcek stand",
    "örümcek stand modelleri",
    "fuar backdrop standı",
    "portatif örümcek stand"
  ]
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildCollectionSchema(
          "Kumaş Örümcek Stand Modelleri",
          "Fuar ve etkinlik kullanımı için kumaş örümcek stand çözümleri.",
          spiderSeoProducts
        )}
      />
      <SpiderListingPage />
    </>
  );
}
