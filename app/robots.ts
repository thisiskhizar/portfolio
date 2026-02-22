import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: "*",
            allow: "/",
            disallow: "/private/", // standard best practice, even if folder doesn't exist
        },
        sitemap: "https://khizar.site/sitemap.xml",
    };
}
