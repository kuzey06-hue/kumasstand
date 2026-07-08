import { ContactPage } from "../../src/site";
import { JsonLd } from "../../src/JsonLd";
import { buildLocalBusinessSchema, buildPageMetadata } from "../../src/seo";

export const metadata = buildPageMetadata({
  title: "İletişim ve Teklif",
  description:
    "Kumaş pano ve kumaş örümcek stand teklif talepleriniz için iletişim bilgileri, WhatsApp yönlendirmesi ve hızlı dönüş kanalları.",
  path: "/iletisim",
  keywords: ["kumaş stand iletişim", "teklif al", "ankara kumaş pano"]
});

export default function Page() {
  return (
    <>
      <JsonLd data={buildLocalBusinessSchema()} />
      <ContactPage />
    </>
  );
}
