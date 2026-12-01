import type { Metadata } from "next";
import { WoodTint } from "@/components/motion";
import { Frame, PageHeading, Spec } from "@/components/ui";
import { woods } from "@/data/company";

export const metadata: Metadata = { title: "Wood library", description: "The six woods we work with, where they grow and how they behave." };

export default function WoodLibraryPage() {
  return (
    <>
      <WoodTint />
      <PageHeading label="Wood library" title="Six trees we trust." intro="We use only a few woods, and we know them very well. In our shops, you can hold all of these in your hand." />
      <ul className="pb-24 md:pb-36">
        {woods.map((wood, index) => (
          <li key={wood.slug} data-wood={wood.tone} className="grid items-center gap-8 px-5 py-6 md:grid-cols-2 md:gap-14 md:px-10 md:py-8">
            <div className={index % 2 ? "md:order-2" : ""}>
              <Frame image={wood.image} alt={wood.name} tone={wood.tone} ratio="3 / 2" sizes="(min-width: 768px) 50vw, 100vw" />
            </div>
            <div>
              <h2 className="font-display text-[clamp(1.92rem,3.75vw,3.38rem)] leading-none">{wood.name}</h2>
              <p className="mt-5 mb-8 max-w-[46ch] text-lg leading-relaxed">{wood.character}</p>
              <Spec
                rows={[
                  ["Grown in", wood.origin],
                  ["Used in", wood.usedIn],
                ]}
              />
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
