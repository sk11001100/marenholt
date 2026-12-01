import Link from "next/link";
import { CompareSlider } from "@/components/interactive";
import { WaveEdge, WoodTint } from "@/components/motion";
import { TeamList } from "@/components/people-lists";
import { Photo } from "@/components/photo";
import { Ripple } from "@/components/ripple";
import { Arrow, Frame, Label, PieceRow, pieceRatio, tallColumn, Title } from "@/components/ui";
import { Worlds } from "@/components/worlds";
import { natureImages, natureShapes, shops, teams, totalPeople, workshops } from "@/data/company";
import { atelier, collection, contract, getPiece, natures, pieces, pieceHref, pieceImage, type Nature } from "@/data/furniture";

// Each natural form is shown beside the furniture that takes its shape from it.
const worldDetails: Record<Nature, { wood: string; slugs: string[] }> = {
  Water: { wood: "smoked", slugs: ["tide-sideboard"] },
  Forest: { wood: "elm", slugs: ["branch-bookcase", "bark-wardrobe"] },
  Stone: { wood: "walnut", slugs: ["canyon-table"] },
  Wind: { wood: "ash", slugs: ["wheat-screen"] },
  Mountain: { wood: "oak", slugs: ["contour-desk"] },
};

export default function HomePage() {
  const featured = ["delta-dining-table", "swell-wardrobe", "drift-lounge-chair"].flatMap((slug) => getPiece("collection", slug) ?? []);
  const seed = getPiece("atelier", "seed-cabinet")!;
  const dune = getPiece("contract", "dune-wall-panels")!;

  const worlds = natures.map((nature) => {
    const { wood, slugs } = worldDetails[nature];
    const shown = slugs.map((slug) => getPiece("collection", slug)!);
    const count = pieces.filter((other) => other.nature === nature).length;
    return {
      name: nature,
      shape: natureShapes[nature],
      wood,
      naturePhoto: <Frame image={natureImages[nature]} alt={`${nature} in nature`} tone={shown[0].tone} sizes="(min-width: 768px) 50vw, 100vw" />,
      pieces: shown.map((piece) => ({
        name: piece.name,
        href: pieceHref(piece),
        ratio: pieceRatio(piece),
        photo: <Frame image={pieceImage(piece)} alt={piece.name} tone={piece.tone} ratio={pieceRatio(piece)} name={`piece-${piece.slug}`} sizes="(min-width: 768px) 50vw, 100vw" rippleOnArrival />,
      })),
      more: (
        <Arrow href={`/collection?nature=${nature}`}>
          {count} pieces shaped by {nature.toLowerCase()}
        </Arrow>
      ),
    };
  });

  return (
    <>
      <WoodTint />

      {/* Opening */}
      <section className="relative h-dvh min-h-[640px] overflow-hidden bg-tannin text-paper">
        <Ripple auto>
          <Photo image="collection/canyon-table-room" alt="The Canyon Table in a dining room" tone="walnut" sizes="100vw" priority />
        </Ripple>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-tannin/55 via-transparent via-45% to-tannin/45" />
        <div className="pointer-events-none relative flex h-full flex-col justify-between px-5 pt-20 pb-32 md:px-10 md:pt-24 md:pb-48">
          <Title delay={1900} className="max-w-[13ch] text-[clamp(2.6rem,6vw,min(6rem,13dvh))] leading-[0.96]">
            Shaped by water, stone and wind.
          </Title>
          <div className="flex flex-wrap items-end justify-between gap-4 text-sm font-medium md:text-base">
            <p>Funen, Denmark. Since 1962.</p>
            <Link href="/collection/canyon-table" className="pointer-events-auto">
              <span className="link-grow">Pictured: Canyon Table →</span>
            </Link>
          </div>
        </div>
        <WaveEdge className="bottom-[-1px]" />
      </section>

      {/* Statement */}
      <section className="px-5 py-16 md:px-10 md:py-24">
        <p data-reveal="lift" className="max-w-[20ch] font-display text-[clamp(1.92rem,3.83vw,4.06rem)] leading-[1]">
          We don&apos;t carve pictures of nature onto furniture. We let it decide the shape.
        </p>
        <div className="mt-8 grid gap-8 text-lg leading-relaxed md:grid-cols-2 md:gap-14">
          <p data-reveal="lift">A wardrobe whose doors ripple like the sea. A table cut through like a canyon. A screen that moves light the way wind moves wheat.</p>
          <p data-reveal="lift" style={{ "--delay": "150ms" } as React.CSSProperties}>
            It started in a boatyard, where we learned that wood will follow the water if you bend it slowly. We have been following it ever since.
          </p>
        </div>
      </section>

      <Worlds worlds={worlds} />

      {/* Collection */}
      <section className="px-5 py-16 md:px-10 md:py-20">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
          <div>
            <Label className="mb-4">Collection</Label>
            <Title as="h2" className="max-w-[13ch] text-[clamp(2.24rem,4.06vw,4.06rem)] leading-[0.96]">
              Carved by machine. Finished by hand.
            </Title>
          </div>
          <Arrow href="/collection">All {collection.length} pieces</Arrow>
        </div>
        <PieceRow pieces={featured} ripple />
      </section>

      {/* Machine and hand */}
      <section className="relative">
        <CompareSlider
          label="Slide between the machine and the hand"
          left={
            <>
              <Photo image="process/cnc-machine-carving" alt="A CNC machine carving a door" tone="smoked" sizes="100vw" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-tannin/80 to-transparent to-50%" />
              <div className="absolute bottom-32 left-5 md:bottom-48 md:left-10">
                <Label className="mb-3">The machine</Label>
                <p className="max-w-[12ch] font-display text-[clamp(1.8rem,3.75vw,4.13rem)] leading-none">For what must be repeated exactly.</p>
              </div>
            </>
          }
          right={
            <>
              <Photo image="process/hand-shaping" alt="A craftsman shaping wood by hand" tone="walnut" sizes="100vw" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-tannin/80 to-transparent to-50%" />
              <div className="absolute right-5 bottom-32 text-right md:right-10 md:bottom-48">
                <Label className="mb-3">The hand</Label>
                <p className="ml-auto max-w-[12ch] font-display text-[clamp(1.8rem,3.75vw,4.13rem)] leading-none">For what must never be repeated.</p>
              </div>
            </>
          }
        />
        <WaveEdge above className="top-[-1px] z-10" />
        <WaveEdge className="bottom-[-1px] z-10" />
      </section>
      <div className="flex flex-wrap justify-between gap-4 px-5 pt-10 pb-4 md:px-10">
        <Arrow href="/about/machine-room">The machine room</Arrow>
        <Arrow href="/about/how-we-work">How we work</Arrow>
      </div>

      {/* Atelier */}
      <section data-wood="bog" className="px-5 py-16 md:px-10 md:py-20">
        <div className="flex flex-col gap-10 md:flex-row md:items-center md:gap-14">
          <Link href="/atelier/seed-cabinet" prefetch className={`block ${tallColumn}`}>
            <Frame image={pieceImage(seed)} alt="The Seed Cabinet" tone="bog" ratio="2 / 3" name="piece-seed-cabinet" sizes="(min-width: 768px) 50vw, 100vw" />
          </Link>
          <div className="min-w-0 flex-1">
            <Label className="mb-6 opacity-70">Atelier. No. 201 of {200 + atelier.length}</Label>
            <Title as="h2" className="text-[clamp(2.4rem,4.64vw,4.64rem)] leading-[0.94]">
              Made once. Never again.
            </Title>
            <p data-reveal="lift" className="mt-8 max-w-[38ch] text-xl leading-snug md:text-2xl">
              For a very few clients, a master carver works for a year or more with hand tools alone. When the piece is finished, we destroy the drawing.
            </p>
            <Arrow href="/atelier" className="mt-10">
              Enter the Atelier
            </Arrow>
          </div>
        </div>
      </section>

      {/* Contract */}
      <section data-wood="oak" className="px-5 py-16 md:px-10 md:py-20">
        <div className="grid gap-10 md:grid-cols-[1fr_2fr]">
          <div>
            <Label className="mb-4">Contract</Label>
            <Title as="h2" className="text-[clamp(2.08rem,4.05vw,4.13rem)] leading-[0.96]">
              Nature, at the scale of buildings.
            </Title>
            <p data-reveal="lift" className="mt-6 max-w-[38ch] text-lg leading-relaxed">
              We work with large building companies on hotels, offices and hundreds of apartments, delivered to the programme and installed by our own people.
            </p>
            <Arrow href="/contract" className="mt-8">
              {contract.length} systems
            </Arrow>
          </div>
          <Link href="/contract/dune-wall-panels" prefetch className="block">
            <Frame image={pieceImage(dune)} alt="Dune Wall Panels in a hotel lobby" tone="oak" name="piece-dune-wall-panels" sizes="(min-width: 768px) 66vw, 100vw" />
          </Link>
        </div>
      </section>

      {/* People */}
      <section className="px-5 py-16 md:px-10 md:py-20">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
          <div>
            <Label className="mb-4">The company</Label>
            <Title as="h2" className="text-[clamp(2.24rem,4.06vw,4.06rem)] leading-[0.96]">
              {`${totalPeople} people, ten teams.`}
            </Title>
          </div>
          <Arrow href="/about/teams">All {teams.length} teams</Arrow>
        </div>
        <TeamList />
      </section>

      {/* Places to visit */}
      <section className="grid items-center gap-8 px-5 py-16 md:grid-cols-[3fr_2fr] md:gap-14 md:px-10 md:py-20">
        <Link href="/workshops" prefetch className="block">
          <Frame image="story/funen-workshop-today" alt="The Marenholt workshops on Funen" tone="oak" sizes="(min-width: 768px) 60vw, 100vw" />
        </Link>
        <div>
          <Label className="mb-4">Come and see us</Label>
          <Title as="h2" className="text-[clamp(2.2rem,4vw,4rem)] leading-none">
            Four shops. Four workshops.
          </Title>
          <p className="mt-4 max-w-[46ch] text-lg leading-relaxed">Put your hand on the furniture in a shop, or come to Funen and watch it being made.</p>
          <div className="mt-6 grid grid-cols-2 gap-6 text-sm font-medium">
            <div>
              <Arrow href="/shops" className="mb-3">
                Shops
              </Arrow>
              <ul className="space-y-1.5">
                {shops.map((shop) => (
                  <li key={shop.slug}>
                    <Link href={`/shops/${shop.slug}`}>
                      <span className="link-grow">{shop.city}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <Arrow href="/workshops" className="mb-3">
                Workshops
              </Arrow>
              <ul className="space-y-1.5">
                {workshops.map((workshop) => (
                  <li key={workshop.slug}>
                    <Link href={`/workshops/${workshop.slug}`}>
                      <span className="link-grow">{workshop.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Careers */}
      <section data-wood="mark" className="px-5 pt-16 pb-36 md:px-10 md:pt-20 md:pb-48">
        <Label className="mb-6">Careers</Label>
        <Link href="/careers" className="group block">
          <p className="max-w-[16ch] font-display text-[clamp(2.24rem,4.93vw,5.22rem)] leading-[0.96] transition-transform duration-1000 ease-tide group-hover:translate-x-3">Experienced hands. Young minds. Room for yours.</p>
        </Link>
        <Arrow href="/careers" className="mt-10">
          See open positions
        </Arrow>
      </section>
    </>
  );
}
