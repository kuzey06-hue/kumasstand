import { BoruPanoSeoPage, buildBoruPanoMetadata } from "../seo-page";

export const metadata = buildBoruPanoMetadata("300x215");

export default function Page() {
  return <BoruPanoSeoPage slug="300x215" />;
}
