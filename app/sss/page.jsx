import { FaqPage } from "../../src/site";
import { JsonLd } from "../../src/JsonLd";
import { buildFaqSchema, buildPageMetadata, homeFaqs } from "../../src/seo";



export const metadata = buildPageMetadata({
  title: "Sık Sorulan Sorular",
  description:
    "Kumaş stand nedir, kumaş backdrop nerede kullanılır, kumaş boru pano ile kumaş boru stand farkı nedir? Kurulum, baskı ve ölçü sorularının cevapları.",
  path: "/sss",
  keywords: ["kumaş stand nedir", "kumaş backdrop nedir", "kumaş boru pano", "kumaş boru stand"]
});

export default function Page() {
  return (
    <>
      <JsonLd data={buildFaqSchema(homeFaqs)} />
      <FaqPage />
    </>
  );
}
