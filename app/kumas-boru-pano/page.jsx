import { BoruPanoListingPage } from "../../src/site";
import { JsonLd } from "../../src/JsonLd";
import {
  boruPanoSeoProducts,
  buildCollectionSchema,
  buildPageMetadata
} from "../../src/seo";

export const metadata = buildPageMetadata({
  title: "Kumaş Pano Modelleri",
  description:
    "85x200, 100x200, 200x200, 300x215 ve geniş ebat kumaş pano modellerini inceleyin. Oxford çantalı, aletsiz kurulan portatif kumaş pano çözümleri.",
  path: "/kumas-boru-pano",
  image: "/product-images/kumas-boru/400x230cm-gorsel.jpg",
  keywords: [
    "kumaş pano modelleri",
    "boru pano",
    "backdrop pano",
    "kumaş pano fiyat teklifi"
  ]
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildCollectionSchema(
          "Kumaş Pano Modelleri",
          "Portatif kumaş pano ve backdrop modelleri.",
          boruPanoSeoProducts
        )}
      />
      <BoruPanoListingPage />
    </>
  );
}
