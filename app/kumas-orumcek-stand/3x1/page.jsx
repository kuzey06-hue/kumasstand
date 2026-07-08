import { SpiderSeoPage, buildSpiderMetadata } from "../seo-page";

export const metadata = buildSpiderMetadata("3x1");

export default function Page() {
  return <SpiderSeoPage slug="3x1" />;
}
