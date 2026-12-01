import type { Metadata } from "next";
import { MakingSwitch } from "@/components/interactive";
import { Photo } from "@/components/photo";
import { Band, Frame, Label, PageHeading } from "@/components/ui";
import { closingSteps, makingRoutes, processSteps, rejections } from "@/data/company";

export const metadata: Metadata = { title: "How we work", description: "One tree's journey, from the forest to your floor." };

function Step({ step, index }: { step: { title: string; image: string; who: string; text: string }; index: number }) {
  return (
    <li className="grid items-center gap-6 md:grid-cols-2 md:gap-14">
      <div className={index % 2 ? "md:order-2" : ""}>
        <Frame image={step.image} alt={step.title} tone={index % 2 ? "oak" : "walnut"} ratio="3 / 2" sizes="(min-width: 768px) 50vw, 100vw" />
      </div>
      <div>
        <p className="text-sm tabular-nums opacity-60">Step {index + 1}</p>
        <h2 className="mt-3 font-display text-[clamp(1.92rem,3.75vw,3.38rem)] leading-none">{step.title}</h2>
        <p data-reveal="lift" className="mt-5 max-w-[46ch] text-lg leading-relaxed">
          {step.text}
        </p>
        <p className="mt-4 text-sm font-medium opacity-65">{step.who}</p>
      </div>
    </li>
  );
}

export default function HowWeWorkPage() {
  const routes = [makingRoutes.machine, makingRoutes.hand].map((route, index) => ({
    key: route.label.toLowerCase(),
    label: route.label,
    title: route.title,
    summary: route.summary,
    steps: route.steps,
    image: <Photo image={route.image} alt={route.title} tone={index ? "walnut" : "smoked"} sizes="(min-width: 768px) 50vw, 100vw" />,
  }));
  return (
    <>
      <PageHeading label="How we work" title="From one tree to your floor." intro="Every piece passes through several specialist teams. Here's the journey, and the point where it divides into two very different ways of making." />

      <section className="px-5 pb-14 md:px-10 md:pb-20">
        <ol className="space-y-10 md:space-y-8">
          {processSteps.map((step, index) => (
            <Step key={step.title} step={step} index={index} />
          ))}
        </ol>
      </section>

      <Band>
        <Label className="mb-3">Step 4: making</Label>
        <h2 className="mb-10 max-w-[18ch] font-display text-[clamp(1.92rem,4.5vw,4.13rem)] leading-none">Here the road divides.</h2>
        <MakingSwitch routes={routes} />
      </Band>

      <section className="px-5 py-14 md:px-10 md:py-20">
        <ol className="space-y-10 md:space-y-8">
          {closingSteps.map((step, index) => (
            <Step key={step.title} step={step} index={index + 4} />
          ))}
        </ol>
      </section>

      <Band dark bottom={false}>
        <Label className="mb-3 opacity-70">What we refuse</Label>
        <h2 className="mb-12 font-display text-[clamp(1.92rem,4.5vw,4.13rem)] leading-none">Our numbers.</h2>
        <dl className="grid gap-10 sm:grid-cols-2 md:grid-cols-4">
          {rejections.map((item) => (
            <div key={item.label} className="border-t border-paper/30 pt-4">
              <dd className="font-serif text-5xl md:text-6xl">{item.value}</dd>
              <dt className="mt-2 text-sm opacity-75">{item.label}</dt>
            </div>
          ))}
        </dl>
      </Band>
    </>
  );
}
