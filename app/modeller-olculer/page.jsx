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
    "Kumaş pano ve kumaş örümcek stand ölçülerini tek sayfada inceleyin. Standart ebatlar, özel üretim yaklaşımı ve kullanım senaryoları.",
  path: "/modeller-olculer",
  image: "/product-images/kumas-boru/600x230cm-gorsel.jpg",
  keywords: [
    "kumaş pano ölçüleri",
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
          [...boruPanoSeoProducts, ...spiderSeoProducts]
        )}
      />
      <ModelsPage />
    </>
  );
}
