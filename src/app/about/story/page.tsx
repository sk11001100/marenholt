import type { Metadata } from "next";
import { Band, Frame, Label, PageHeading, Rule, tallColumn } from "@/components/ui";
import { founder, timeline } from "@/data/company";

export const metadata: Metadata = { title: "Our story", description: "From a boatyard on Funen in 1962 to a company of 670 people." };

export default function StoryPage() {
  return (
    <>
      <PageHeading label="Our story" title="It started with a boat." intro="Maren Holt learned one thing from building boats: wood will follow the water, if you bend it slowly. Everything we make still comes from that." />

      <section className="px-5 pb-14 md:px-10">
        <ol>
          {timeline.map((event, index) => (
            <li key={event.year} className="grid gap-6 py-6 md:grid-cols-[1fr_2fr] md:gap-14 md:py-8">
              <div>
                <Rule className="mb-4 md:hidden" />
                <p data-reveal="lift" className="font-display text-[clamp(3.2rem,5.8vw,5.22rem)] leading-none">
                  {event.year}
                </p>
              </div>
              <div>
                <Rule className="mb-6 hidden md:block" />
                <div className={event.image ? "grid gap-8 lg:grid-cols-2" : ""}>
                  <div>
                    <h2 className="font-serif text-4xl">{event.title}</h2>
                    <p data-reveal="lift" className="mt-4 max-w-[50ch] text-lg leading-relaxed">
                      {event.text}
                    </p>
                  </div>
                  {event.image ? <Frame image={event.image} alt={event.title} tone={index === 0 ? "smoked" : "oak"} ratio="3 / 2" sizes="(min-width: 1024px) 33vw, 100vw" /> : null}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <Band dark bottom={false} className="flex flex-col gap-10 md:flex-row md:items-center md:gap-14">
        <div className={tallColumn}>
          <Frame image={founder.image} alt={founder.name} tone="smoked" ratio="2 / 3" sizes="(min-width: 768px) 50vw, 100vw" />
        </div>
        <div className="min-w-0 flex-1">
          <Label className="mb-5 opacity-70">
            {founder.name}, {founder.years}
          </Label>
          <p data-reveal="lift" className="max-w-[20ch] font-display text-[clamp(1.8rem,3.75vw,3.6rem)] leading-[1.05]">
            “Don&apos;t force it. Ask it, and wait.”
          </p>
          <p className="mt-6 max-w-[44ch] font-serif text-xl italic opacity-85">Written above the steam box in the old shed, which is still there, next door to the Atelier.</p>
        </div>
      </Band>
    </>
  );
}
