import { itinerary } from "@/lib/itinerary";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { DayDetailClient } from "@/components/day/DayDetailClient";

export async function generateStaticParams() {
    return itinerary.map((day) => ({
        slug: day.slug,
    }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const day = itinerary.find((d) => d.slug === slug);
    if (!day) return { title: "Day Not Found" };

    return {
        title: `${day.title} | Phu Quoc 7 Day Itinerary`,
        description: day.shortDescription,
    };
}

export default async function DayPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const dayIndex = itinerary.findIndex((d) => d.slug === slug);
    const day = itinerary[dayIndex];

    if (!day) {
        notFound();
    }

    const prevDay = itinerary[dayIndex - 1];
    const nextDay = itinerary[dayIndex + 1];

    return (
        <DayDetailClient day={day} prevDay={prevDay} nextDay={nextDay} />
    );
}
