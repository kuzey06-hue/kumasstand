import { SpiderSeoPage, buildSpiderMetadata } from "../seo-page";

export const metadata = buildSpiderMetadata("3x6");

export default function Page() {
  return <SpiderSeoPage slug="3x6" />;
}
