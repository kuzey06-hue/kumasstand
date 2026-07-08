import { FaqPage } from "../../src/site";
import { JsonLd } from "../../src/JsonLd";
import { buildFaqSchema, buildPageMetadata } from "../../src/seo";

const faqEntries = [
  {
    question: "Kumaş stand nedir?",
    answer:
      "Kumaş stand, alüminyum taşıyıcı sistem üzerine giydirilen baskılı kumaş yüzeyle kullanılan portatif tanıtım ürünüdür."
  },
  {
    question: "Kumaş pano ile kumaş örümcek stand arasındaki fark nedir?",
    answer:
      "Kumaş pano boru profil tabanlı, sade ve temiz bir backdrop çözümüdür. Kumaş örümcek stand ise katlanabilir iskelet yapısıyla daha kompakt taşınır."
  },
  {
    question: "Kurulum kolay mı?",
    answer:
      "Evet. Modeller sahada hızlı kurulacak şekilde planlanır ve çoğu uygulama aletsiz veya minimum müdahaleyle hazırlanır."
  },
  {
    question: "Özel ölçü yapılabilir mi?",
    answer:
      "Standart modeller dışında projeye göre özel ölçü değerlendirmesi yapılabilir."
  }
];

export const metadata = buildPageMetadata({
  title: "Sık Sorulan Sorular",
  description:
    "Kumaş pano ve kumaş örümcek stand ürünleri hakkında kurulum, baskı değişimi, taşıma, kullanım alanları ve özel ölçü sorularının cevapları.",
  path: "/sss",
  keywords: ["kumaş stand sss", "kumaş pano sorular", "örümcek stand sss"]
});

export default function Page() {
  return (
    <>
      <JsonLd data={buildFaqSchema(faqEntries)} />
      <FaqPage />
    </>
  );
}
