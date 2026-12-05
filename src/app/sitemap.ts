import { MetadataRoute } from "next";

const BASE_URL = "https://spray-scribe.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date().toISOString();

  return [
    // Core marketing pages — highest priority
    { url: BASE_URL,                       lastModified: now, changeFrequency: "weekly",  priority: 1.0 },
    { url: `${BASE_URL}/pricing`,          lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/features`,         lastModified: now, changeFrequency: "monthly", priority: 0.9 },

    // Tool landing pages — high priority (these rank for specific keywords)
    { url: `${BASE_URL}/tools/blog-generator`,       lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/tools/instagram-caption`,    lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/tools/youtube-description`,  lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/tools/youtube-script`,       lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/tools/product-description`,  lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/tools/code-assistant`,       lastModified: now, changeFrequency: "monthly", priority: 0.8 },

    // Auth pages
    { url: `${BASE_URL}/signup`,           lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/login`,            lastModified: now, changeFrequency: "monthly", priority: 0.5 },

    // Legal pages
    { url: `${BASE_URL}/privacy`,          lastModified: now, changeFrequency: "yearly",  priority: 0.3 },
    { url: `${BASE_URL}/terms`,            lastModified: now, changeFrequency: "yearly",  priority: 0.3 },
    { url: `${BASE_URL}/support`,          lastModified: now, changeFrequency: "monthly", priority: 0.4 },
  ];
}
