import { BoruPanoSeoPage, buildBoruPanoMetadata } from "../seo-page";

export const metadata = buildBoruPanoMetadata("600x243h");

export default function Page() {
  return <BoruPanoSeoPage slug="600x243h" />;
}
