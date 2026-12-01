import type { Metadata } from "next";
import Link from "next/link";
import { WaveField } from "@/components/motion";
import { Arrow, Frame, Label, pieceRatio, Title } from "@/components/ui";
import { atelier, pieceHref, pieceImage } from "@/data/furniture";

export const metadata: Metadata = { title: "Atelier", description: "One-of-a-kind furniture, carved entirely by hand and never repeated." };

const steps = [
  { title: "A conversation", text: "We start with you, and with the room. There is no catalogue here and no price list." },
  { title: "One drawing", text: "Our designers and a master carver propose a single idea, drawn only for you." },
  { title: "A year or more", text: "It is carved with hand tools alone. You can visit, and you'll have a private page to follow it." },
  { title: "One certificate", text: "We install it ourselves and destroy the drawing. Your certificate says what only you can own." },
];

export default function AtelierPage() {
  return (
    <div className="bg-tannin text-paper">
      <section className="relative flex min-h-[62dvh] flex-col justify-end overflow-hidden px-5 pb-10 md:px-10">
        <WaveField color="rgba(233,232,225,0.13)" lines={34} className="absolute inset-0 size-full" />
        <div className="relative">
          <Label className="mb-6 opacity-70">Atelier. {atelier.length} pieces in the archive</Label>
          <Title className="text-[clamp(3rem,7.5vw,7.5rem)] leading-[0.96]">Made once.</Title>
          <p data-reveal="lift" className="mt-5 max-w-[48ch] font-serif text-xl leading-snug italic md:text-2xl">
            Each of these exists one time, in one home, and was made by hand for the person who lives there.
          </p>
        </div>
      </section>

      <section className="px-5 py-14 md:px-10 md:py-20">
        <Label className="mb-6 border-t border-paper/25 pt-4 opacity-70">The archive</Label>
        <ol className="space-y-8">
          {atelier.map((piece, index) => (
            <li key={piece.slug} className="border-paper/15 not-first:border-t not-first:pt-8">
              <Link href={pieceHref(piece)} prefetch className={`group flex flex-col gap-6 md:items-center md:gap-14 ${index % 2 ? "md:flex-row-reverse" : "md:flex-row"}`}>
                {/* A third of the screen for tall photos and half for wide ones, unless a short window needs less to show the whole photo. */}
                <div className={piece.tall ? "md:w-[min(33.333vw,64dvh)] md:shrink-0" : "md:w-[min(50vw,144dvh)] md:shrink-0"}>
                  <Frame image={pieceImage(piece)} alt={piece.name} tone={piece.tone} ratio={pieceRatio(piece)} maxHeight="96dvh" name={`piece-${piece.slug}`} sizes={piece.tall ? "(min-width: 768px) 34vw, 100vw" : "(min-width: 768px) 50vw, 100vw"} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium opacity-70">
                    No. {piece.atelierNumber}. {piece.owner}
                  </p>
                  <h2 className="mt-3 font-serif text-4xl md:text-5xl">
                    <span className="link-grow">{piece.name}</span>
                  </h2>
                  <p className="mt-2 text-lg font-medium">{piece.shape}</p>
                  <p className="mt-4 max-w-[52ch] text-lg leading-relaxed opacity-85">{piece.story}</p>
                  <p className="mt-4 text-sm opacity-70">{piece.handHours?.toLocaleString("en-GB")} hours by hand</p>
                </div>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="px-5 pt-6 pb-36 md:px-10 md:pb-44">
        <Label className="mb-8 border-t border-paper/25 pt-4 opacity-70">How a commission works</Label>
        <ol className="grid gap-10 md:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title} data-reveal="lift" style={{ "--delay": `${index * 120}ms` } as React.CSSProperties}>
              <p className="text-sm tabular-nums opacity-60">{index + 1}</p>
              <h3 className="mt-3 font-serif text-3xl">{step.title}</h3>
              <p className="mt-3 font-serif text-xl leading-snug italic opacity-85">{step.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-16 flex flex-wrap gap-10">
          <Arrow href="/atelier/request">Request a private conversation</Arrow>
          <Arrow href="/atelier/private">Existing clients</Arrow>
        </div>
      </section>
    </div>
  );
}
