import { SpiderSeoPage, buildSpiderMetadata } from "../seo-page";

export const metadata = buildSpiderMetadata("3x3");

export default function Page() {
  return <SpiderSeoPage slug="3x3" />;
}
