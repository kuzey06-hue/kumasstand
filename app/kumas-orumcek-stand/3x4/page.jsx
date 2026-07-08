import { SpiderSeoPage, buildSpiderMetadata } from "../seo-page";

export const metadata = buildSpiderMetadata("3x4");

export default function Page() {
  return <SpiderSeoPage slug="3x4" />;
}
