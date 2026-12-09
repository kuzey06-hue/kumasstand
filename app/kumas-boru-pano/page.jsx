import { BoruPanoListingPage } from "../../src/site";
import { JsonLd } from "../../src/JsonLd";
import {
  boruPanoSeoProducts,
  buildCollectionSchema,
  buildPageMetadata
} from "../../src/seo";

export const metadata = buildPageMetadata({
  title: "Kumaş Boru Pano ve Kumaş Boru Stand Modelleri",
  description:
    "85x200'den 600x243'e 10 ebat kumaş boru pano (kumaş boru stand) modeli. 25 mm alüminyum boru iskelet, likralı kumaş baskı, Oxford çanta; fuar ve backdrop için aletsiz kurulum.",
  path: "/kumas-boru-pano",
  image: "/product-images/kumas-boru/400x230cm-gorsel.jpg",
  keywords: [
    "kumaş boru pano",
    "kumaş boru stand",
    "kumaş backdrop",
    "kumaş stand",
    "kumaş pano"
  ]
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildCollectionSchema(
          "Kumaş Boru Pano ve Kumaş Boru Stand Modelleri",
          "Alüminyum boru iskeletli, likralı kumaş baskılı portatif kumaş boru pano ve kumaş backdrop modelleri.",
          boruPanoSeoProducts,
          "/kumas-boru-pano"
        )}
      />
      <BoruPanoListingPage />
    </>
  );
}
