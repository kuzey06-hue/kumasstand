import { MockupPage } from "../../src/site";
import { JsonLd } from "../../src/JsonLd";
import { buildBreadcrumbSchema, buildPageMetadata } from "../../src/seo";

export const metadata = buildPageMetadata({
  title: "Mockup Hazırla",
  description:
    "Kumaş pano ve kumaş örümcek stand için tasarımınızı mockup üzerinde önizleyin, teklif sürecini hızlandırın.",
  path: "/mockup-hazirla",
  keywords: ["stand mockup", "kumaş pano mockup", "örümcek stand mockup"]
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Ana Sayfa", path: "/" },
          { name: "Mockup Hazırla", path: "/mockup-hazirla" }
        ])}
      />
      <MockupPage />
    </>
  );
}
