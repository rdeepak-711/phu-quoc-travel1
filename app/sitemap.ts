import { MetadataRoute } from "next";
import { itinerary } from "@/lib/itinerary";

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = "https://phuquoc-travel.vercel.app"; // Placeholder domain

    const dayUrls = itinerary.map((day) => ({
        url: `${baseUrl}/day/${day.slug}`,
        lastModified: new Date(),
        changeFrequency: "monthly" as const,
        priority: 0.8,
    }));

    return [
        {
            url: baseUrl,
            lastModified: new Date(),
            changeFrequency: "weekly",
            priority: 1,
        },
        {
            url: `${baseUrl}/book`,
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.9,
        },
        ...dayUrls,
    ];
}
