import { BoruPanoSeoPage, buildBoruPanoMetadata } from "../seo-page";

export const metadata = buildBoruPanoMetadata("100x200h");

export default function Page() {
  return <BoruPanoSeoPage slug="100x200h" />;
}
