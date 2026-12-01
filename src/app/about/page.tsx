import type { Metadata } from "next";
import Link from "next/link";
import { WaveEdge, WaveField } from "@/components/motion";
import { Photo } from "@/components/photo";
import { Ripple } from "@/components/ripple";
import { Arrow, Frame, Label, Rule, tallColumn, Title } from "@/components/ui";
import { ceo, shops, teams, totalPeople } from "@/data/company";
import { pieces } from "@/data/furniture";
import { rowItem, rowShare } from "@/lib/rows";

export const metadata: Metadata = { title: "About", description: "The story, people, teams and forests behind Marenholt." };

const sections = [
  { href: "/about/story", title: "Our story", note: "From a boatyard in 1962", image: "story/boatyard-1962", tone: "smoked" as const },
  { href: "/about/leadership", title: "Leadership", note: `${ceo.name} and ${teams.length} team leads`, image: ceo.image, tone: "elm" as const },
  { href: "/about/teams", title: "Teams", note: `${totalPeople} people in ${teams.length} teams`, image: "teams/workshop-makers", tone: "oak" as const },
  { href: "/about/how-we-work", title: "How we work", note: "From a tree to your floor", image: "process/oil-finishing", tone: "walnut" as const },
  { href: "/about/machine-room", title: "Machine room", note: "Eleven five-axis machines", image: "process/cnc-machine-carving", tone: "smoked" as const },
  { href: "/about/forests", title: "Our forests", note: "Where the wood comes from", image: "forest/forest-wide", tone: "ash" as const },
];

export default function AboutPage() {
  const stats = [
    ["1962", "founded on Funen"],
    [String(totalPeople), "people"],
    [String(teams.length), "specialist teams"],
    [String(shops.length), "shops in Europe"],
    [String(pieces.length), "designs on these pages"],
    ["€0", "for delivery and installation"],
  ];
  return (
    <>
      <section className="relative overflow-hidden bg-tannin px-5 pt-28 pb-28 text-paper md:px-10 md:pt-36 md:pb-44">
        <WaveField color="rgba(233,232,225,0.15)" lines={30} className="absolute inset-0 size-full" />
        <div className="relative">
          <Label className="mb-6 opacity-70">About Marenholt</Label>
          <Title className="text-[clamp(2.6rem,5.8vw,5.8rem)] leading-[0.98]">Sea, and a small forest.</Title>
          <p data-reveal="lift" className="mt-6 max-w-[56ch] text-lg leading-relaxed">
            Our name joins two old words: mare, the sea, and holt, a small wood. It is also the first name of Maren Holt, who started bending oak in a boat shed on Funen in 1962.
          </p>
        </div>
        <WaveEdge small className="bottom-[-1px] z-10" />
      </section>

      <section className="grid grid-cols-2 border-b border-current/25 md:grid-cols-6">
        {stats.map(([value, label]) => (
          <div key={label} className="border-current/25 px-5 py-7 odd:border-r md:border-r md:px-6 md:last:border-r-0">
            <p className="font-serif text-4xl md:text-5xl">{value}</p>
            <p className="mt-1 text-sm opacity-70">{label}</p>
          </div>
        ))}
      </section>

      <section className="flex flex-col gap-10 px-5 py-14 md:flex-row md:items-center md:gap-14 md:px-10 md:py-20">
        <div className={tallColumn}>
          <Frame image={ceo.image} alt={ceo.name} tone="elm" ratio="2 / 3" sizes="(min-width: 768px) 40vw, 100vw" />
        </div>
        <div className="min-w-0 flex-1">
          <Label className="mb-6">
            {ceo.name}, {ceo.role}
          </Label>
          <blockquote data-reveal="lift" className="max-w-[20ch] font-display text-[clamp(1.8rem,3.75vw,3.6rem)] leading-[1.05]">
            “{ceo.message}”
          </blockquote>
          <Arrow href="/about/leadership#letter" className="mt-8">
            Read her letter
          </Arrow>
        </div>
      </section>

      <section className="px-5 pb-24 md:px-10 md:pb-36">
        <Rule className="mb-4" />
        <Label className="mb-6">Everything about us</Label>
        <div className="space-y-8">
          {[sections.slice(0, 3), sections.slice(3)].map((row) => (
            <ul key={row[0].href} className="flex flex-col gap-8 md:flex-row md:gap-3">
              {row.map((section) => {
                // The portrait stays whole, and the row keeps every photo at one height.
                const ratio = section.image === ceo.image ? "2 / 3" : "3 / 2";
                return (
                  <li key={section.href} className={rowItem} style={rowShare(ratio)}>
                    <Link href={section.href} className="group block">
                      <div className="relative overflow-hidden" style={{ aspectRatio: ratio }}>
                        <div className="absolute inset-0 transition-transform duration-[1.4s] ease-tide group-hover:scale-105">
                          <Ripple>
                            <Photo image={section.image} alt={section.title} tone={section.tone} sizes="(min-width: 1024px) 33vw, 50vw" />
                          </Ripple>
                        </div>
                      </div>
                      <h2 className="mt-3 font-serif text-3xl md:text-4xl">
                        <span className="link-grow">{section.title}</span>
                      </h2>
                      <p className="mt-1 text-sm opacity-70">{section.note}</p>
                    </Link>
                  </li>
                );
              })}
            </ul>
          ))}
        </div>
      </section>
    </>
  );
}
