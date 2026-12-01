import type { Metadata } from "next";
import { LeaderList } from "@/components/people-lists";
import { Label, Title } from "@/components/ui";
import { ceo, teams } from "@/data/company";

export const metadata: Metadata = { title: "Leadership", description: "Our chief executive, Ida Holt, and the leads of our ten teams." };

export default function LeadershipPage() {
  return (
    <>
      <section className="px-5 pt-28 pb-14 md:px-10 md:pt-32 md:pb-20">
        <Label as="h1" className="mb-8">
          Leadership. {ceo.name} and {teams.length} team leads
        </Label>
        <LeaderList />
      </section>

      <section id="letter" className="scroll-mt-10 px-5 pb-36 md:px-10 md:pb-44">
        <Label className="mb-5 border-t border-current/25 pt-4">A letter from our CEO</Label>
        <Title as="h2" className="text-[clamp(2.2rem,4vw,4rem)] leading-none">Two rooms, one company.</Title>
        <div className="mt-8 grid gap-6 md:grid-cols-3 md:gap-10">
          {ceo.letter.map((paragraph) => (
            <p key={paragraph} data-reveal="lift" className="text-lg leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>
        <p className="mt-8 font-serif text-2xl">{ceo.name}</p>
      </section>
    </>
  );
}
