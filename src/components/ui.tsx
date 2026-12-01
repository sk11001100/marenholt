import Link from "next/link";
import { ViewTransition } from "react";
import { collection, euros, pieceHref, pieceImage, type Piece } from "@/data/furniture";
import { rowItem, rowShare } from "@/lib/rows";
import { WaveEdge } from "./motion";
import { Photo } from "./photo";
import { Ripple } from "./ripple";

/** Holds the page's height for the moment before its content arrives. */
export function PageLoading() {
  return <div className="min-h-dvh" />;
}

/** Small text above a section. Pass `as="h2"` when it names the section that follows. */
export function Label({ children, className = "", as: Tag = "p" }: { children: React.ReactNode; className?: string; as?: "p" | "h1" | "h2" }) {
  return <Tag className={`text-sm font-medium ${className}`}>{children}</Tag>;
}

/** A large title whose words rise into place one after another. */
export function Title({
  children,
  as: Tag = "h1",
  className = "",
  delay = 0,
}: {
  children: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  delay?: number;
}) {
  return (
    <Tag data-reveal="words" className={`font-display ${className}`} style={{ "--delay": `${delay}ms` } as React.CSSProperties} aria-label={children}>
      {children.split(" ").map((word, index) => (
        <span key={`${word}-${index}`} aria-hidden="true">
          <span className="word">
            <span style={{ "--i": index } as React.CSSProperties}>{word}</span>
          </span>{" "}
        </span>
      ))}
    </Tag>
  );
}

export function Rule({ className = "" }: { className?: string }) {
  return <div data-reveal="rule" className={`h-px bg-current opacity-30 ${className}`} />;
}

export function Arrow({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link href={href} className={`group inline-flex items-center gap-3 text-sm font-medium ${className}`}>
      <span className="link-grow">{children}</span>
      <span aria-hidden="true" className="transition-transform duration-500 ease-tide group-hover:translate-x-1.5">
        →
      </span>
    </Link>
  );
}

export function PageHeading({
  label,
  title,
  intro,
  className = "",
}: {
  label: string;
  title: string;
  intro?: string;
  className?: string;
}) {
  return (
    <header className={`grid items-end gap-6 px-5 pt-28 pb-10 md:grid-cols-2 md:gap-14 md:px-10 md:pt-32 md:pb-12 ${className}`}>
      <div>
        <Label className="mb-4">{label}</Label>
        <Title className="text-[clamp(2.4rem,4.9vw,4.9rem)] leading-[0.98]">{title}</Title>
      </div>
      {intro ? (
        <p data-reveal="lift" className="max-w-[58ch] text-lg leading-relaxed" style={{ "--delay": "300ms" } as React.CSSProperties}>
          {intro}
        </p>
      ) : null}
    </header>
  );
}

/** A coloured section whose edges are waves into the page around it. Leave an edge off where the next section is the same colour or brings its own wave. */
export function Band({
  dark,
  top = true,
  bottom = true,
  className = "",
  children,
}: {
  dark?: boolean;
  top?: boolean;
  bottom?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section className={`relative px-5 md:px-10 ${top ? "pt-28 md:pt-44" : "pt-20 md:pt-32"} ${bottom ? "pb-28 md:pb-44" : "pb-20 md:pb-32"} ${dark ? "bg-tannin text-paper" : "bg-bone"} ${className}`}>
      {top ? <WaveEdge above small className="top-[-1px] z-10" /> : null}
      {children}
      {bottom ? <WaveEdge small className="bottom-[-1px] z-10" /> : null}
    </section>
  );
}

/** A tall photo at the height that fits the screen, so text can sit right beside it with nothing empty between. */
export const tallColumn = "md:w-[min(48dvh,45vw)] md:shrink-0";

/** The photograph's own shape. Every photo is 3:2 or 2:3, so showing it at that shape never cuts anything off. */
export const pieceRatio = (piece: Piece) => (piece.tall ? "2 / 3" : "3 / 2");

/** As wide as the space allows, but narrow enough that the photo's height still fits on the screen. */
const fitWidth = (ratio: string, maxHeight: string) => `min(100%, calc(${maxHeight} * ${ratio}))`;

/** Reveals its whole photograph on scroll. A shared name lets it glide into the matching photo on the next page. */
export function Frame({
  image,
  alt,
  tone,
  ratio = "3 / 2",
  maxHeight = "72dvh",
  name,
  sizes,
  priority,
  ripple = true,
  rippleOnArrival,
  className = "",
}: {
  image: string;
  alt: string;
  tone?: Piece["tone"];
  ratio?: string;
  maxHeight?: string;
  name?: string;
  sizes?: string;
  priority?: boolean;
  ripple?: boolean;
  rippleOnArrival?: boolean;
  className?: string;
}) {
  const photo = <Photo image={image} alt={alt} tone={tone} sizes={sizes} priority={priority} />;
  const frame = (
    <div data-reveal="image" className={`relative overflow-hidden ${className}`} style={{ aspectRatio: ratio, width: fitWidth(ratio, maxHeight) }}>
      <div className="absolute inset-0">{ripple ? <Ripple auto={rippleOnArrival}>{photo}</Ripple> : photo}</div>
    </div>
  );
  if (!name) return frame;
  return (
    <ViewTransition name={name} share="morph" default="none">
      {frame}
    </ViewTransition>
  );
}

export function PieceCard({ piece, sizes, ripple }: { piece: Piece; sizes?: string; ripple?: boolean }) {
  return (
    <Link href={pieceHref(piece)} prefetch className="group block">
      <div className="overflow-hidden">
        <div className="transition-transform duration-[1.4s] ease-tide group-hover:scale-[1.035]">
          <Frame image={pieceImage(piece)} alt={piece.name} tone={piece.tone} ratio={pieceRatio(piece)} name={`piece-${piece.slug}`} sizes={sizes} ripple={ripple} />
        </div>
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3 className="font-serif text-2xl leading-tight">
          <span className="link-grow">{piece.name}</span>
        </h3>
        <p className="shrink-0 text-sm tabular-nums">{piece.price ? euros(piece.price) : piece.atelierNumber ? `No. ${piece.atelierNumber}` : piece.type}</p>
      </div>
      <p className="mt-1 text-sm opacity-65">{piece.shape}</p>
    </Link>
  );
}

/** Pieces in one row that fills the width: all whole, all the same height, with nothing empty between them. */
export function PieceRow({ pieces, sizes = "(min-width: 768px) 33vw, 100vw", ripple }: { pieces: Piece[]; sizes?: string; ripple?: boolean }) {
  return (
    <div className="flex flex-col gap-8 md:flex-row md:gap-3">
      {pieces.map((piece) => (
        <div key={piece.slug} className={rowItem} style={rowShare(pieceRatio(piece))}>
          <PieceCard piece={piece} sizes={sizes} ripple={ripple} />
        </div>
      ))}
    </div>
  );
}

/** Title and text beside the whole photo, so the page opens on one screen. */
export function PageHero({ label, title, intro, image, alt, tone }: { label: string; title: string; intro?: string; image: string; alt: string; tone?: Piece["tone"] }) {
  return (
    <section className="grid items-end gap-8 px-5 pt-28 pb-12 md:grid-cols-[2fr_3fr] md:gap-14 md:px-10 md:pt-32 md:pb-20">
      <div>
        <Label className="mb-5">{label}</Label>
        <Title className="text-[clamp(2.08rem,3.75vw,3.75rem)] leading-[0.98]">{title}</Title>
        {intro ? (
          <p data-reveal="lift" className="mt-6 max-w-[52ch] text-lg leading-relaxed" style={{ "--delay": "300ms" } as React.CSSProperties}>
            {intro}
          </p>
        ) : null}
      </div>
      <Frame image={image} alt={alt} tone={tone} priority sizes="(min-width: 768px) 60vw, 100vw" />
    </section>
  );
}

/** Small photographs of the furniture moving in one line. The second copy makes the loop seamless, and reduced motion gets one row to scroll by hand. */
export function FurnitureStrip() {
  const copy = (repeat: boolean) =>
    collection.map((piece) => (
      <Link
        key={`${piece.slug}-${repeat}`}
        href={pieceHref(piece)}
        prefetch={false}
        aria-label={repeat ? undefined : piece.name}
        aria-hidden={repeat || undefined}
        tabIndex={repeat ? -1 : undefined}
        className={`relative block h-24 shrink-0 overflow-hidden transition-opacity duration-300 hover:opacity-80 md:h-28 ${repeat ? "motion-reduce:hidden" : ""}`}
        style={{ aspectRatio: pieceRatio(piece) }}
      >
        <Photo image={pieceImage(piece)} alt="" tone={piece.tone} sizes="180px" />
      </Link>
    ));
  return (
    <div className="overflow-x-auto motion-safe:overflow-hidden">
      <div className="strip flex w-max gap-1">
        {copy(false)}
        {copy(true)}
      </div>
    </div>
  );
}

export function Spec({ rows }: { rows: [string, React.ReactNode][] }) {
  return (
    <dl className="border-t border-current/25">
      {rows.map(([term, value]) => (
        <div key={term} className="grid grid-cols-[9rem_1fr] gap-4 border-b border-current/25 py-3 text-sm">
          <dt className="text-sm font-medium opacity-65">{term}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
