import { itinerary } from "@/lib/itinerary";

export function generateTripSchema() {
    return {
        "@context": "https://schema.org",
        "@type": "TouristTrip",
        name: "Phu Quoc 6 Nights 7 Days Itinerary",
        description: "A complete travel guide for a 7-day trip to Phu Quoc Island, Vietnam.",
        touristType: ["Family", "Adventure", "Luxury"],
        itinerary: itinerary.map((day) => ({
            "@type": "City", // or TouristAttraction
            name: day.title,
            description: day.shortDescription,
            url: `https://phuquoc-travel.vercel.app/day/${day.slug}`,
            image: day.images[0] || "",
        })),
        offers: {
            "@type": "Offer",
            name: "7 Day Package",
            priceCurrency: "USD",
            availability: "https://schema.org/InStock",
            url: "https://phuquoc-travel.vercel.app/book",
        },
        provider: {
            "@type": "TravelAgency",
            name: "NextStop Holidays",
            email: "nivethan@nextstopholidays.com",
            telephone: "+91 9842721800",
        },
    };
}
