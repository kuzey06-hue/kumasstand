import { ModelsPage } from "../../src/site";
import { JsonLd } from "../../src/JsonLd";
import {
  boruPanoSeoProducts,
  buildCollectionSchema,
  buildPageMetadata,
  spiderSeoProducts
} from "../../src/seo";

export const metadata = buildPageMetadata({
  title: "Modeller ve Ölçüler",
  description:
    "Kumaş boru pano (kumaş boru stand) ve kumaş örümcek stand ölçüleri tek sayfada: 85x200'den 600x243'e kumaş backdrop ebatları ve özel ölçü seçenekleri.",
  path: "/modeller-olculer",
  image: "/product-images/kumas-boru/600x230cm-gorsel.jpg",
  keywords: [
    "kumaş boru pano ölçüleri",
    "kumaş backdrop ölçüleri",
    "örümcek stand ölçüleri",
    "modeller ve ölçüler",
    "özel ebat stand"
  ]
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildCollectionSchema(
          "Kumaş Stand Modelleri ve Ölçüleri",
          "Kumaş pano ve kumaş örümcek stand ölçü koleksiyonu.",
          [...boruPanoSeoProducts, ...spiderSeoProducts],
          "/modeller-olculer"
        )}
      />
      <ModelsPage />
    </>
  );
}
