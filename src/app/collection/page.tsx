import type { Metadata } from "next";
import { CollectionRows } from "@/components/collection-rows";
import { Photo } from "@/components/photo";
import { Frame, Label, PieceCard, pieceRatio, Title } from "@/components/ui";
import { natureImages, natureShapes } from "@/data/company";
import { collection, euros, natures, pieceHref, pieceImage } from "@/data/furniture";

export const metadata: Metadata = { title: "Collection", description: "Furniture whose shapes come from water, forest, stone, wind and mountain." };

export default function CollectionPage() {
  const types = [...new Set(collection.map((piece) => piece.type))];

  return (
    <CollectionRows
      natures={natures.map((nature) => ({
        name: nature,
        shape: natureShapes[nature],
        photo: (
          <>
            <Frame image={natureImages[nature]} alt={`${nature} in nature`} sizes="(min-width: 768px) 33vw, 100vw" />
            <p className="mt-3 text-sm font-medium opacity-70">In nature</p>
          </>
        ),
      }))}
      types={types}
      heading={
        <div className="grid items-end gap-6 md:grid-cols-2 md:gap-14">
          <div>
            <Label className="mb-4">Collection. {collection.length} pieces</Label>
            <Title className="text-[clamp(2.4rem,4.9vw,4.9rem)] leading-[0.98]">Things nature already knew.</Title>
          </div>
          <p className="max-w-[52ch] text-lg leading-relaxed">Every shape starts outdoors. We cut it on five-axis machines, then our makers sand and oil it by hand. Delivery and installation are always free.</p>
        </div>
      }
      items={collection.map((piece) => ({
        slug: piece.slug,
        name: piece.name,
        shape: piece.shape,
        nature: piece.nature,
        type: piece.type,
        price: piece.price ? euros(piece.price) : "",
        href: pieceHref(piece),
        ratio: pieceRatio(piece),
        card: <PieceCard piece={piece} sizes="(min-width: 768px) 33vw, 100vw" ripple />,
        thumb: <Photo image={pieceImage(piece)} alt="" tone={piece.tone} sizes="112px" />,
      }))}
    />
  );
}
