import Link from "next/link";
import { AddToCart } from "@/components/interactive";
import { WoodTint } from "@/components/motion";
import { Arrow, Frame, Label, PieceRow, pieceRatio, Spec, tallColumn, Title } from "@/components/ui";
import { teams } from "@/data/company";
import { euros, pieceImage, pieces, type Piece } from "@/data/furniture";
import { getPrice } from "@/lib/shopify";

const related = (piece: Piece) => {
  const sameRange = pieces.filter((other) => other.range === piece.range && other.slug !== piece.slug);
  const sameNature = sameRange.filter((other) => other.nature === piece.nature);
  return [...sameNature, ...sameRange.filter((other) => other.nature !== piece.nature)].slice(0, 3);
};

const madeBy: Record<Piece["range"], string[]> = {
  collection: ["timber-selection", "design-studio", "cnc-machines", "workshop-makers", "delivery-installation"],
  atelier: ["timber-selection", "atelier-carvers", "delivery-installation"],
  contract: ["contract-projects", "design-studio", "cnc-machines", "workshop-makers", "delivery-installation"],
};

const heroPhoto = (piece: Piece) => (piece.tall ? tallColumn : "md:w-3/5 md:shrink-0");

const madeIn: Record<Piece["range"], [string, string][]> = {
  collection: [["/workshops/machine-hall", "Machine hall"], ["/workshops/makers-workshop", "Makers' workshop"]],
  atelier: [["/workshops/atelier-room", "Atelier room"]],
  contract: [["/workshops/machine-hall", "Machine hall"], ["/workshops/makers-workshop", "Makers' workshop"]],
};

function MadeIn({ piece }: { piece: Piece }) {
  return (
    <span className="flex flex-wrap gap-x-3 gap-y-1">
      {madeIn[piece.range].map(([href, name]) => (
        <Link key={href} href={href}>
          <span className="link-grow">{name}</span>
        </Link>
      ))}
    </span>
  );
}

function Team({ piece }: { piece: Piece }) {
  return (
    <span className="flex flex-wrap gap-x-3 gap-y-1">
      {madeBy[piece.range].flatMap((slug) => teams.find((team) => team.slug === slug) ?? []).map((team) => (
        <Link key={team.slug} href={`/about/teams/${team.slug}`}>
          <span className="link-grow">{team.name}</span>
        </Link>
      ))}
    </span>
  );
}

function Gallery({ piece }: { piece: Piece }) {
  if (!piece.extra?.length) return null;
  return (
    <section className="grid items-start gap-3 gap-y-8 px-5 pb-14 md:grid-cols-2 md:px-10 md:pb-20">
      {piece.extra.map((view) => (
        <div key={view}>
          <Frame image={pieceImage(piece, view)} alt={`${piece.name}, ${view === "closeup" ? "close-up" : "in a room"}`} tone={piece.tone} ratio="3 / 2" />
          <Label className="mt-3 opacity-60">{view === "closeup" ? "Close-up" : "In a room"}</Label>
        </div>
      ))}
    </section>
  );
}

function Related({ piece, title }: { piece: Piece; title: string }) {
  return (
    <section className="px-5 pb-24 md:px-10 md:pb-36">
      <Label as="h2" className="mb-6 border-t border-current/25 pt-4">
        {title}
      </Label>
      <PieceRow pieces={related(piece)} />
    </section>
  );
}

export async function CollectionPiece({ piece }: { piece: Piece }) {
  const price = await getPrice(piece.slug, piece.price ?? 0);
  return (
    <>
      <WoodTint />
      <div data-wood={piece.tone}>
        <section className="flex flex-col gap-10 px-5 pt-28 pb-14 md:flex-row md:items-start md:gap-14 md:px-10 md:pt-32 md:pb-20">
          <div className={heroPhoto(piece)}>
            <Frame image={pieceImage(piece)} alt={piece.name} tone={piece.tone} ratio={pieceRatio(piece)} name={`piece-${piece.slug}`} priority sizes="(min-width: 768px) 60vw, 100vw" />
          </div>
          <div className="min-w-0 flex-1 md:sticky md:top-28">
            <Label className="mb-4 opacity-70">
              {piece.type}. {piece.nature}
            </Label>
            <Title className="text-[clamp(2.4rem,4.5vw,4.13rem)] leading-none">{piece.name}</Title>
            <p className="mt-6 text-lg leading-relaxed">{piece.story}</p>
            <p className="mt-8 text-3xl font-light tracking-tight">{euros(price)}</p>
            <div className="mt-6">
              <AddToCart slug={piece.slug} />
            </div>
            <div className="mt-10">
              <Label className="mb-3">Piece passport</Label>
              <Spec
                rows={[
                  ["Shape", piece.shape],
                  ["Wood", piece.woods.join(", ")],
                  ["Grown in", piece.origin],
                  ["Size", piece.size],
                  ["Made", "CNC carved, then finished by hand"],
                  ["Made in", <MadeIn key="made-in" piece={piece} />],
                  ["Lead time", piece.leadTime],
                  ["Delivery", "Free, installed by our own team"],
                  ["Team", <Team key="team" piece={piece} />],
                ]}
              />
            </div>
          </div>
        </section>
        <Gallery piece={piece} />
      </div>
      <Related piece={piece} title="Also from the Collection" />
    </>
  );
}

export function AtelierPiece({ piece }: { piece: Piece }) {
  return (
    <div className="bg-tannin text-paper">
      <section className="flex flex-col gap-10 px-5 pt-28 pb-14 md:flex-row md:items-start md:gap-14 md:px-10 md:pt-32 md:pb-20">
        <div className={heroPhoto(piece)}>
          <Frame image={pieceImage(piece)} alt={piece.name} tone={piece.tone} ratio={pieceRatio(piece)} name={`piece-${piece.slug}`} priority sizes="(min-width: 768px) 60vw, 100vw" />
        </div>
        <div className="min-w-0 flex-1 md:sticky md:top-28">
          <Label className="mb-4 opacity-70">
            No. {piece.atelierNumber}. Made once. Never repeated.
          </Label>
          <Title className="text-[clamp(2.4rem,4.5vw,4.13rem)] leading-none">{piece.name}</Title>
          <p className="mt-6 font-serif text-2xl leading-snug italic">{piece.story}</p>
          <div className="mt-10">
            <Spec
              rows={[
                ["Shape", piece.shape],
                ["Wood", piece.woods.join(", ")],
                ["Grown in", piece.origin],
                ["Size", piece.size],
                ["By hand", `${piece.handHours?.toLocaleString("en-GB")} hours, hand tools only`],
                ["Made in", <MadeIn key="made-in" piece={piece} />],
                ["Lives in", piece.owner],
                ["Team", <Team key="team" piece={piece} />],
              ]}
            />
          </div>
          <p className="mt-8 text-sm opacity-70">This piece is not for sale, and it will not be made again. We would make you something else.</p>
          <Arrow href="/atelier/request" className="mt-5">
            Request a private conversation
          </Arrow>
        </div>
      </section>
      <Gallery piece={piece} />
      <Related piece={piece} title="From the archive" />
    </div>
  );
}

export function ContractPiece({ piece }: { piece: Piece }) {
  return (
    <>
      <WoodTint />
      <div data-wood={piece.tone}>
        <section className="grid items-start gap-10 px-5 pt-28 pb-14 md:grid-cols-[3fr_2fr] md:gap-14 md:px-10 md:pt-32 md:pb-20">
          <Frame image={pieceImage(piece)} alt={`${piece.name}, installed`} tone={piece.tone} name={`piece-${piece.slug}`} priority sizes="(min-width: 768px) 60vw, 100vw" />
          <div className="md:sticky md:top-28">
            <Label className="mb-4 opacity-70">
              Contract system. {piece.type}
            </Label>
            <Title className="text-[clamp(2.24rem,4.5vw,4.13rem)] leading-none">{piece.name}</Title>
            <p className="mt-6 text-lg leading-relaxed">{piece.story}</p>
            <Arrow href="/contract/enquiry" className="mt-8">
              Start a project
            </Arrow>
            <Label className="mt-10 mb-3">Specification</Label>
            <Spec
              rows={[
                ["Reference project", piece.project],
                ["Used in", piece.usedIn],
                ["Shape", piece.shape],
                ["Wood", piece.woods.join(", ")],
                ["Grown in", piece.origin],
                ["Size", piece.size],
                ["Production", "5-axis CNC, finished by hand"],
                ["Made in", <MadeIn key="made-in" piece={piece} />],
                ["Installation", "Included, by our own team"],
                ["Team", <Team key="team" piece={piece} />],
              ]}
            />
          </div>
        </section>
        <Gallery piece={piece} />
      </div>
      <Related piece={piece} title="More systems" />
    </>
  );
}
