import {
  SITE_URL,
  boruPanoSeoProducts,
  spiderSeoProducts,
  staticSeoRoutes
} from "../src/seo";

export default function sitemap() {
  const now = new Date();
  const routes = [
    ...staticSeoRoutes,
    ...boruPanoSeoProducts.map((item) => item.path),
    ...spiderSeoProducts.map((item) => item.path)
  ];

  return routes.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.8
  }));
}
