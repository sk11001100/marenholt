import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { WaveEdge } from "@/components/motion";
import { Arrow, Band, Frame, Label, PageHero, PieceRow, tallColumn } from "@/components/ui";
import { getTeam, teams, workshops } from "@/data/company";
import { pieces } from "@/data/furniture";
import { getJobs } from "@/lib/wordpress";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return teams.map((team) => ({ slug: team.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const team = getTeam((await params).slug);
  return team ? { title: team.name, description: team.summary } : {};
}

export default async function TeamPage({ params }: Props) {
  const team = getTeam((await params).slug);
  if (!team) notFound();
  const worksOn = team.worksOn.flatMap((slug) => pieces.find((piece) => piece.slug === slug) ?? []);
  const openJobs = (await getJobs()).filter((job) => job.team === team.slug);
  const index = teams.indexOf(team);
  const next = teams[(index + 1) % teams.length];
  const workshop = workshops.find((entry) => entry.team === team.slug);

  return (
    <>
      <PageHero label={`${team.people} people. ${team.group} team`} title={team.name} intro={team.summary} image={team.image} alt={`${team.name} at work`} tone={team.group === "Workshop" ? "oak" : "smoked"} />

      <section className="flex flex-col gap-10 px-5 pb-14 md:flex-row md:gap-14 md:px-10 md:pb-20">
        <div className={tallColumn}>
          <Frame image={team.lead.image} alt={team.lead.name} tone={team.group === "Workshop" ? "walnut" : "smoked"} ratio="2 / 3" sizes="(min-width: 768px) 40vw, 100vw" />
          <p className="mt-4 font-serif text-3xl">{team.lead.name}</p>
          <p className="text-sm">{team.lead.role}</p>
          <p className="mt-2 text-sm font-medium opacity-65">{team.lead.proof}</p>
        </div>
        <div className="min-w-0 flex-1">
          <blockquote data-reveal="lift" className="max-w-[22ch] font-display text-[clamp(1.8rem,3.74vw,3.4rem)] leading-[1.08]">
            “{team.lead.message}”
          </blockquote>
          <Label className="mt-10 mb-3">What we do each day</Label>
          <ol className="border-t border-current/25">
            {team.day.map((item, step) => (
              <li key={item} className="grid grid-cols-[2.5rem_1fr] border-b border-current/25 py-4 text-lg">
                <span className="text-sm tabular-nums leading-7 opacity-60">{step + 1}</span>
                {item}
              </li>
            ))}
          </ol>
          {workshop ? (
            <Arrow href={`/workshops/${workshop.slug}`} className="mt-6">
              See where they work: the {workshop.name.toLowerCase()}
            </Arrow>
          ) : null}
        </div>
      </section>

      <section className="px-5 pb-14 md:px-10 md:pb-20">
        <Label as="h2" className="mb-6 border-t border-current/25 pt-4">
          Work we&apos;re proud of
        </Label>
        <PieceRow pieces={worksOn} />
      </section>

      <Band bottom={false}>
        <Label className="mb-6">Join this team</Label>
        {openJobs.length ? (
          <ul className="border-t border-current/25">
            {openJobs.map((job) => (
              <li key={job.slug} className="border-b border-current/25">
                <Link href={`/careers/${job.slug}`} className="flex flex-wrap items-baseline justify-between gap-3 py-4">
                  <span className="font-serif text-3xl">
                    <span className="link-grow">{job.title}</span>
                  </span>
                  <span className="text-sm tabular-nums">
                    {job.location}. {job.salary}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="max-w-[46ch] text-lg">Nothing open on this team right now, but we always read open applications.</p>
        )}
        <Arrow href="/careers" className="mt-6">
          All positions
        </Arrow>
      </Band>

      <Link href={`/about/teams/${next.slug}`} className="group relative block bg-tannin px-5 pt-28 pb-16 text-paper md:px-10 md:pt-44 md:pb-24">
        <WaveEdge above small color="var(--color-bone)" className="top-[-1px] z-10" />
        <Label className="mb-3 opacity-70">Next team</Label>
        <p className="font-display text-[clamp(2.24rem,4.64vw,4.64rem)] leading-none transition-transform duration-1000 ease-tide group-hover:translate-x-3">{next.name} →</p>
      </Link>
    </>
  );
}
