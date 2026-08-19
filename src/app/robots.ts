import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/quan-tri", "/api/admin"],
    },
    sitemap: "https://dienmayhailan.vn/sitemap.xml",
  };
}
