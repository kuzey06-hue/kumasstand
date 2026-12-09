import { JsonLd } from "../../src/JsonLd";
import { SpiderPage } from "../../src/site";
import {
  buildBreadcrumbSchema,
  buildPageMetadata,
  buildProductSchema,
  capitalizeTr,
  getSpiderSeoProduct
} from "../../src/seo";

export function buildSpiderMetadata(slug) {
  const product = getSpiderSeoProduct(slug);

  return buildPageMetadata({
    title: `${product.name} Özellikleri ve Fiyat Teklifi`,
    description: `${product.name} (${product.size} cm), katlanır iskeletli portatif kumaş backdrop ve kumaş stand sistemidir. ${capitalizeTr(product.useCase)} için uygundur, 10-15 dakikada aletsiz kurulur.`,
    path: product.path,
    image: product.image,
    keywords: [
      product.name.toLocaleLowerCase("tr-TR"),
      "kumaş örümcek stand",
      "kumaş backdrop",
      "kumaş stand",
      "fuar backdrop"
    ],
    type: "article"
  });
}

export function SpiderSeoPage({ slug }) {
  const product = getSpiderSeoProduct(slug);

  return (
    <>
      <JsonLd data={buildProductSchema(product, "Kumaş Örümcek Stand", [`${product.slug} Kumaş Backdrop`, `${product.slug} Kumaş Stand`])} />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Ana Sayfa", path: "/" },
          { name: "Kumaş Örümcek Stand", path: "/kumas-orumcek-stand" },
          { name: product.name, path: product.path }
        ])}
      />
      <SpiderPage slug={slug} />
    </>
  );
}
