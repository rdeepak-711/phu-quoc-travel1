import { Hero } from "@/components/home/Hero";
import { Timeline } from "@/components/timeline/Timeline";
import { SchemaJSON } from "@/components/seo/SchemaJSON";
import { generateTripSchema } from "@/lib/schema";
import { HOME_CONTENT } from "@/content/home";

export default function Home() {
  const tripSchema = generateTripSchema();

  return (
    <>
      <SchemaJSON json={tripSchema} />
      <Hero />
      <section className="bg-sand-cream py-20">
        <div className="container mx-auto px-4 text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-emerald-deep mb-4">{HOME_CONTENT.itinerarySection.title}</h2>
          <p className="text-tropical-green max-w-2xl mx-auto">{HOME_CONTENT.itinerarySection.description}</p>
        </div>
        <Timeline />
      </section>
    </>
  );
}

