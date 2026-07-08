import { BoruPanoSeoPage, buildBoruPanoMetadata } from "../seo-page";

export const metadata = buildBoruPanoMetadata("400x243h");

export default function Page() {
  return <BoruPanoSeoPage slug="400x243h" />;
}
