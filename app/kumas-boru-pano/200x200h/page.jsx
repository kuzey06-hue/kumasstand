import { BoruPanoSeoPage, buildBoruPanoMetadata } from "../seo-page";

export const metadata = buildBoruPanoMetadata("200x200h");

export default function Page() {
  return <BoruPanoSeoPage slug="200x200h" />;
}
