import { HomePage } from "../src/site";
import { JsonLd } from "../src/JsonLd";
import {
  buildOrganizationSchema,
  buildPageMetadata,
  buildFaqSchema,
  buildWebsiteSchema,
  homeFaqs
} from "../src/seo";

const baseMetadata = buildPageMetadata({
  title: "Kumaş Stand, Kumaş Backdrop ve Kumaş Boru Pano",
  description:
    "Kumaş stand, kumaş backdrop, kumaş boru stand ve kumaş boru pano sistemleri. Fuar, etkinlik ve mağaza için alüminyum iskeletli, aletsiz kurulan portatif çözümler. Ankara.",
  path: "/",
  keywords: [
    "kumaş stand",
    "kumaş backdrop",
    "kumaş boru stand",
    "kumaş boru pano",
    "kumaş örümcek stand"
  ]
});

export const metadata = {
  ...baseMetadata,
  title: { absolute: "Kumaş Stand, Kumaş Backdrop ve Kumaş Boru Pano | KumasStand" }
};

export default function Page() {
  return (
    <>
      <JsonLd data={buildWebsiteSchema()} />
      <JsonLd data={buildOrganizationSchema()} />
      <JsonLd data={buildFaqSchema(homeFaqs)} />
      <HomePage />
    </>
  );
}
