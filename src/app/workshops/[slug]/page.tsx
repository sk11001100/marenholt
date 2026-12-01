import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrow, Frame, Label, PieceRow, Spec, Title } from "@/components/ui";
import { getTeam, getWorkshop, workshops } from "@/data/company";
import { pieces } from "@/data/furniture";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return workshops.map((workshop) => ({ slug: workshop.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const workshop = getWorkshop((await params).slug);
  return workshop ? { title: workshop.name, description: workshop.text } : {};
}

export default async function WorkshopPage({ params }: Props) {
  const workshop = getWorkshop((await params).slug);
  if (!workshop) notFound();
  const team = getTeam(workshop.team);
  const madeHere = (team?.worksOn ?? []).flatMap((slug) => pieces.find((piece) => piece.slug === slug) ?? []);

  return (
    <>
      <section className="grid items-start gap-10 px-5 pt-28 pb-14 md:grid-cols-[3fr_2fr] md:gap-14 md:px-10 md:pt-32 md:pb-20">
        <Frame image={workshop.image} alt={workshop.name} tone={workshop.tone} name={`workshop-${workshop.slug}`} priority sizes="(min-width: 768px) 60vw, 100vw" />
        <div>
          <Label className="mb-4">Workshop. {workshop.place}</Label>
          <Title className="text-[clamp(2.4rem,4vw,4rem)] leading-none">{workshop.name}</Title>
          <p className="mt-5 text-lg leading-relaxed">{workshop.text}</p>
          <Arrow href="/contact" className="mt-6">
            {workshop.book}
          </Arrow>
          <div className="mt-8">
            <Spec
              rows={[
                ["Visits", workshop.visits],
                ["Made here", workshop.makes],
                [
                  "Who works here",
                  team ? (
                    <Link key="team" href={`/about/teams/${team.slug}`}>
                      <span className="link-grow">
                        {team.name}, {team.people} people
                      </span>
                    </Link>
                  ) : null,
                ],
              ]}
            />
          </div>
        </div>
      </section>

      <section className="px-5 pb-14 md:px-10 md:pb-20">
        <Label className="mb-5 border-t border-current/25 pt-4">What you&apos;ll see</Label>
        <ol className="grid gap-6 md:grid-cols-3 md:gap-10">
          {workshop.see.map((item, index) => (
            <li key={item} data-reveal="lift" className="grid grid-cols-[2rem_1fr] text-lg leading-snug" style={{ "--delay": `${index * 100}ms` } as React.CSSProperties}>
              <span className="text-sm tabular-nums leading-7 opacity-60">{index + 1}</span>
              {item}
            </li>
          ))}
        </ol>
      </section>

      <section className="px-5 pb-36 md:px-10 md:pb-44">
        <Label as="h2" className="mb-5 border-t border-current/25 pt-4">
          Work that passed through here
        </Label>
        <PieceRow pieces={madeHere} />
      </section>
    </>
  );
}
