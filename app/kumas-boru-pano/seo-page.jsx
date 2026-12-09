import { JsonLd } from "../../src/JsonLd";
import { BoruPanoPage } from "../../src/site";
import {
  buildBreadcrumbSchema,
  buildPageMetadata,
  buildProductSchema,
  capitalizeTr,
  getBoruPanoSeoProduct
} from "../../src/seo";

export function buildBoruPanoMetadata(slug) {
  const product = getBoruPanoSeoProduct(slug);

  return buildPageMetadata({
    title: `${product.name} Özellikleri ve Fiyat Teklifi`,
    description: `${product.name} modeli; portatif, aletsiz kurulum odaklı kumaş pano çözümüdür. ${capitalizeTr(product.useCase)} için uygundur.`,
    path: product.path,
    image: product.image,
    keywords: [
      product.name.toLowerCase(),
      "kumaş pano fiyatı",
      "kumaş pano özellikleri",
      "backdrop stand"
    ],
    type: "article"
  });
}

export function BoruPanoSeoPage({ slug }) {
  const product = getBoruPanoSeoProduct(slug);

  return (
    <>
      <JsonLd data={buildProductSchema(product, "Kumaş Pano")} />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Ana Sayfa", path: "/" },
          { name: "Kumaş Pano", path: "/kumas-boru-pano" },
          { name: product.name, path: product.path }
        ])}
      />
      <BoruPanoPage slug={slug} />
    </>
  );
}
