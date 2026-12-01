import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EnquiryForm } from "@/components/interactive";
import { Label, Spec, Title } from "@/components/ui";
import { teams } from "@/data/company";
import { getJobs } from "@/lib/wordpress";

type Props = { params: Promise<{ slug: string }> };

const OPEN_APPLICATION = "open-application";
const fields = [
  { name: "name", label: "Your name", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "work", label: "A link to something you've made or done" },
  { name: "message", label: "What would you like to work on?", multiline: true },
];

export async function generateStaticParams() {
  return [...(await getJobs()).map((job) => ({ slug: job.slug })), { slug: OPEN_APPLICATION }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (slug === OPEN_APPLICATION) return { title: "Open application" };
  const job = (await getJobs()).find((entry) => entry.slug === slug);
  return job ? { title: job.title, description: job.summary } : {};
}

export default async function JobPage({ params }: Props) {
  const { slug } = await params;

  if (slug === OPEN_APPLICATION) {
    return (
      <section className="grid gap-12 px-5 pt-36 pb-24 md:grid-cols-2 md:px-10 md:pt-48">
        <div>
          <Label className="mb-6">Careers</Label>
          <Title className="max-w-[10ch] text-[clamp(2.4rem,4.06vw,3.77rem)] leading-none">Open application.</Title>
          <p className="mt-6 max-w-[40ch] text-lg">Show us what you do. We read everything, and we reply to everyone.</p>
        </div>
        <EnquiryForm kind="application" button="Send application" fields={fields} />
      </section>
    );
  }

  const job = (await getJobs()).find((entry) => entry.slug === slug);
  if (!job) notFound();
  const team = teams.find((entry) => entry.slug === job.team);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: job.summary,
    employmentType: job.type === "Full-time" ? "FULL_TIME" : "OTHER",
    datePosted: "2026-10-01",
    hiringOrganization: { "@type": "Organization", name: "Marenholt (fictional company)" },
    jobLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: job.location, addressCountry: "DK" } },
    baseSalary: { "@type": "MonetaryAmount", currency: "EUR", value: { "@type": "QuantitativeValue", minValue: job.salaryMin, maxValue: job.salaryMax, unitText: "YEAR" } },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <section className="px-5 pt-36 pb-14 md:px-10 md:pt-48 md:pb-20">
        <Label className="mb-5">
          {job.path}. {team?.name}
        </Label>
        <Title className="max-w-[14ch] text-[clamp(2.4rem,5.22vw,4.64rem)] leading-[0.96]">{job.title}</Title>
        <p className="mt-8 max-w-[50ch] text-xl leading-relaxed md:ml-[33%]">{job.summary}</p>
      </section>
      <section className="grid gap-14 px-5 pb-20 md:grid-cols-2 md:gap-20 md:px-10 md:pb-32">
        <div className="space-y-12">
          <Spec
            rows={[
              ["Pay", job.salary],
              ["Location", job.location],
              ["Contract", job.type],
              ["Team", team ? <Link key="team" href={`/about/teams/${team.slug}`}><span className="link-grow">{team.name}</span></Link> : ""],
              ["Team lead", team?.lead.name],
            ]}
          />
          <div>
            <h2 className="mb-4 font-serif text-3xl">What you&apos;ll do</h2>
            <ul className="space-y-2 text-lg">
              {job.duties.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-4 font-serif text-3xl">What you need</h2>
            <ul className="space-y-2 text-lg">
              {job.needs.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
        <div>
          <h2 className="mb-8 font-serif text-4xl">Apply</h2>
          <EnquiryForm kind="application" button="Send application" fields={fields} />
        </div>
      </section>
    </>
  );
}
