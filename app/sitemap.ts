import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
    return [
        {
            url: "https://khizar.site",
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 1,
        },
        // Add more URLs here if your portfolio gets multi-page routes like /blog/post-1
    ];
}
