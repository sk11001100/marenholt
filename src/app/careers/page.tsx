import type { Metadata } from "next";
import Link from "next/link";
import { WaveEdge, WaveField } from "@/components/motion";
import { Arrow, Band, Frame, Label, Title } from "@/components/ui";
import { careerPaths, hiringSteps } from "@/data/company";
import { getJobs } from "@/lib/wordpress";

export const metadata: Metadata = { title: "Careers", description: "Join the makers, programmers, designers and specialists of Marenholt." };

export default async function CareersPage() {
  const jobs = await getJobs();
  return (
    <>
      <section className="relative flex min-h-[72dvh] flex-col justify-end overflow-hidden bg-tannin px-5 pb-32 text-paper md:px-10 md:pb-52">
        <WaveField color="rgba(232,66,27,0.38)" lines={28} className="absolute inset-0 size-full" />
        <div className="relative">
          <Label className="mb-6">Careers. {jobs.length} open positions</Label>
          <Title className="text-[clamp(2.8rem,6.4vw,6.4rem)] leading-[0.98] text-mark">Experienced hands. Young minds.</Title>
          <p data-reveal="lift" className="mt-6 max-w-[52ch] text-lg leading-relaxed">
            Our workshop runs on decades of experience. Our office runs on young specialists who have already led serious work. Both sides teach each other, every day.
          </p>
        </div>
        <WaveEdge className="bottom-[-1px] z-10" />
      </section>

      <section className="grid md:grid-cols-2">
        <Frame image="careers/master-apprentice" alt="A master craftsman teaching an apprentice" tone="oak" sizes="(min-width: 768px) 50vw, 100vw" />
        <Frame image="careers/office-team" alt="Office specialists reviewing a building model" tone="smoked" sizes="(min-width: 768px) 50vw, 100vw" />
      </section>

      <section id="positions" className="px-5 py-14 md:px-10 md:py-20">
        <h2 className="mb-10 font-display text-[clamp(2.08rem,4.06vw,3.77rem)] leading-none">Open positions</h2>
        <ul className="border-t border-current/30">
          {jobs.map((job) => (
            <li key={job.slug} className="border-b border-current/30">
              <Link href={`/careers/${job.slug}`} className="group grid gap-x-6 gap-y-1 py-5 transition-colors duration-500 hover:bg-bone md:grid-cols-[2fr_1fr_1fr_1fr] md:items-baseline">
                <span className="font-serif text-3xl md:text-4xl">
                  <span className="link-grow">{job.title}</span>
                </span>
                <span className="text-sm font-medium">{job.path}</span>
                <span className="text-sm">{job.location}</span>
                <span className="text-sm tabular-nums">{job.salary}</span>
              </Link>
            </li>
          ))}
        </ul>
        <Arrow href="/careers/open-application" className="mt-8">
          Don&apos;t see your job? Send an open application
        </Arrow>
      </section>

      <Band>
        <h2 className="mb-12 font-display text-[clamp(2.08rem,4.06vw,3.77rem)] leading-none">Two ways to grow.</h2>
        <div className="grid gap-12 md:grid-cols-2">
          {Object.entries(careerPaths).map(([path, steps]) => (
            <div key={path}>
              <Label className="mb-5">{path}</Label>
              <ol className="flex flex-wrap items-baseline gap-3 font-serif text-3xl md:text-4xl">
                {steps.map((step, index) => (
                  <li key={step} className="flex items-baseline gap-3">
                    {step}
                    {index < steps.length - 1 ? <span aria-hidden="true" className="text-mark">→</span> : null}
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
        <p className="mt-10 max-w-[56ch] text-lg leading-relaxed">We promote on what you have done, not how old you are. Our team leads range from their late twenties to their early sixties.</p>
      </Band>

      <section className="px-5 py-20 md:px-10 md:py-32">
        <h2 className="mb-12 font-display text-[clamp(2.08rem,4.06vw,3.77rem)] leading-none">How we hire.</h2>
        <ol className="grid gap-10 sm:grid-cols-2 md:grid-cols-4">
          {hiringSteps.map((step, index) => (
            <li key={step.title} data-reveal="lift" className="border-t border-current/30 pt-4" style={{ "--delay": `${index * 100}ms` } as React.CSSProperties}>
              <p className="text-sm tabular-nums opacity-60">{index + 1}</p>
              <h3 className="mt-2 font-serif text-3xl">{step.title}</h3>
              <p className="mt-3 leading-relaxed opacity-80">{step.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-14 max-w-[56ch] text-sm leading-relaxed opacity-70">We welcome applicants of every age and background. Pay is shown on every job, and we use one published pay scale for each role.</p>
      </section>
    </>
  );
}
