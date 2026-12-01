import type { Metadata } from "next";
import Link from "next/link";
import { Arrow, Band, Frame, Label, PageHeading } from "@/components/ui";
import { contract, pieceHref, pieceImage } from "@/data/furniture";

export const metadata: Metadata = { title: "Contract", description: "Carved oak systems for hotels, offices and hundreds of apartments." };

const facts = [
  ["400", "apartments in one project"],
  ["0.1 mm", "tolerance, so patterns meet across every joint"],
  ["1", "full-size sample room built on site, before production"],
  ["100%", "installed by our own teams, at no charge"],
];

export default function ContractPage() {
  return (
    <>
      <PageHeading label="Contract" title="Nature, on schedule." intro="Our project teams work with building companies and architects from the first drawing to the final handover. The machines let us repeat a design exactly, 400 times, and the installers make sure you can't find the joins." />

      <section className="grid border-y border-current/25 md:grid-cols-4">
        {facts.map(([value, label]) => (
          <div key={label} className="border-current/25 px-5 py-8 not-last:border-b md:px-10 md:not-last:border-r md:not-last:border-b-0">
            <p className="font-serif text-5xl md:text-6xl">{value}</p>
            <p className="mt-2 text-sm opacity-70">{label}</p>
          </div>
        ))}
      </section>

      <section className="px-5 py-14 md:px-10 md:py-20">
        <Label className="mb-6">Schedule of systems</Label>
        <div className="hidden grid-cols-[3rem_2fr_2fr_2fr_1fr] gap-4 border-b border-current/40 pb-2 text-sm font-medium opacity-60 md:grid">
          <span>Ref.</span>
          <span>System</span>
          <span>Used in</span>
          <span>Reference project</span>
          <span>Element</span>
        </div>
        <ul>
          {contract.map((piece, index) => (
            <li key={piece.slug} className="border-b border-current/25">
              <Link href={pieceHref(piece)} prefetch className="group grid gap-x-4 gap-y-1 py-4 transition-colors duration-500 hover:bg-bone md:grid-cols-[3rem_2fr_2fr_2fr_1fr] md:items-baseline">
                <span className="text-sm tabular-nums opacity-60">C{String(index + 1).padStart(2, "0")}</span>
                <span className="font-serif text-3xl">{piece.name}</span>
                <span className="text-sm">{piece.usedIn}</span>
                <span className="text-sm">{piece.project}</span>
                <span className="text-sm font-medium opacity-70">{piece.nature}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="px-5 pb-14 md:px-10 md:pb-20">
        <div className="grid items-start gap-3 gap-y-8 md:grid-cols-3">
          {contract.slice(0, 3).map((piece) => (
            <Link key={piece.slug} href={pieceHref(piece)} prefetch className="group block">
              <Frame image={pieceImage(piece)} alt={piece.name} tone={piece.tone} ratio="3 / 2" name={`piece-${piece.slug}`} sizes="(min-width: 768px) 33vw, 100vw" />
              <p className="mt-3 font-serif text-2xl">
                <span className="link-grow">{piece.name}</span>
              </p>
              <p className="text-sm opacity-65">{piece.project}</p>
            </Link>
          ))}
        </div>
      </section>

      <Band bottom={false}>
        <p className="max-w-[20ch] font-display text-[clamp(1.92rem,4.5vw,4.13rem)] leading-none">Building something large?</p>
        <Arrow href="/contract/enquiry" className="mt-8">
          Start a project with Clara Moreau&apos;s team
        </Arrow>
      </Band>
    </>
  );
}
