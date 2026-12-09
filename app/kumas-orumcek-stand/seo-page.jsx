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
    description: `${product.name}, portatif kumaş örümcek stand çözümüdür. ${capitalizeTr(product.useCase)} için uygundur ve etkinliklerde hızlı kurulum avantajı sunar.`,
    path: product.path,
    image: product.image,
    keywords: [
      product.name.toLowerCase(),
      "kumaş örümcek stand fiyatı",
      "örümcek stand özellikleri",
      "fuar stand backdrop"
    ],
    type: "article"
  });
}

export function SpiderSeoPage({ slug }) {
  const product = getSpiderSeoProduct(slug);

  return (
    <>
      <JsonLd data={buildProductSchema(product, "Kumaş Örümcek Stand")} />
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
