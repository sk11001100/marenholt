import type { Metadata } from "next";
import { Arrow, Frame, Label, PageHero } from "@/components/ui";

export const metadata: Metadata = { title: "Our forests", description: "Where our wood comes from, and how we look after those forests." };

const promises = [
  { title: "One tree at a time", text: "We choose standing trees with the forester. We don't buy whole clearings." },
  { title: "Two for one", text: "For each tree we fell, two are planted with the foresters we work with." },
  { title: "Dead wood stays", text: "Fallen trees stay on the forest floor, where beetles, fungi and birds need them." },
  { title: "Offcuts go somewhere", text: "Offcuts become small pieces and apprentice practice, and then heat for the workshop." },
];

export default function ForestsPage() {
  return (
    <>
      <PageHero label="Our forests" title="A slow supplier." intro="An oak needs about 150 years before it's ready for us. Whoever planted the trees we use today never saw this company, and we plant for people we'll never meet." image="forest/forest-wide" alt="A managed oak and beech forest" tone="ash" />
      <section className="px-5 pb-14 md:px-10 md:pb-20">
        <Label className="mb-6">How we look after them</Label>
        <ol className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {promises.map((promise, index) => (
            <li key={promise.title} data-reveal="lift" className="border-t border-current/30 pt-4" style={{ "--delay": `${index * 100}ms` } as React.CSSProperties}>
              <h2 className="font-serif text-3xl">{promise.title}</h2>
              <p className="mt-3 leading-relaxed opacity-80">{promise.text}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="grid items-center gap-10 px-5 pb-24 md:grid-cols-2 md:gap-14 md:px-10 md:pb-36">
        <Frame image="forest/planting" alt="Foresters planting young oak trees" tone="walnut" ratio="3 / 2" sizes="(min-width: 768px) 50vw, 100vw" />
        <div>
          <p className="max-w-[18ch] font-display text-[clamp(1.8rem,3.75vw,3.38rem)] leading-[1.05]">These oaks will be ready in about 2175.</p>
          <Arrow href="/wood-library" className="mt-8">
            See the wood library
          </Arrow>
        </div>
      </section>
    </>
  );
}
