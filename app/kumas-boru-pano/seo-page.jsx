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
    description: `${product.name} (kumaş boru stand): 25 mm alüminyum boru iskelet ve likralı kumaş baskılı, aletsiz kurulan portatif backdrop. ${capitalizeTr(product.useCase)} için uygundur.`,
    path: product.path,
    image: product.image,
    keywords: [
      product.name.toLocaleLowerCase("tr-TR"),
      `${product.size} kumaş boru stand`,
      "kumaş boru pano",
      "kumaş boru stand",
      "kumaş backdrop"
    ],
    type: "article"
  });
}

export function BoruPanoSeoPage({ slug }) {
  const product = getBoruPanoSeoProduct(slug);

  return (
    <>
      <JsonLd data={buildProductSchema(product, "Kumaş Boru Pano", [`${product.size} Kumaş Boru Stand`, `${product.size} Kumaş Pano`, `${product.size} Kumaş Backdrop`])} />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Ana Sayfa", path: "/" },
          { name: "Kumaş Boru Pano", path: "/kumas-boru-pano" },
          { name: product.name, path: product.path }
        ])}
      />
      <BoruPanoPage slug={slug} />
    </>
  );
}
