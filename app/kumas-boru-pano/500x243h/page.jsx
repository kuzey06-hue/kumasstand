import { BoruPanoSeoPage, buildBoruPanoMetadata } from "../seo-page";

export const metadata = buildBoruPanoMetadata("500x243h");

export default function Page() {
  return <BoruPanoSeoPage slug="500x243h" />;
}
