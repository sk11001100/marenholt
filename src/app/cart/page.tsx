import type { Metadata } from "next";
import { CartView } from "@/components/interactive";
import { Photo } from "@/components/photo";
import { Label, Title } from "@/components/ui";
import { collection, pieceHref, pieceImage } from "@/data/furniture";
import { getPrice } from "@/lib/shopify";

export const metadata: Metadata = { title: "Cart" };

export default async function CartPage() {
  const catalogue = await Promise.all(
    collection.map(async (piece) => ({
      slug: piece.slug,
      name: piece.name,
      href: pieceHref(piece),
      price: await getPrice(piece.slug, piece.price ?? 0),
      image: <Photo image={pieceImage(piece)} alt={piece.name} tone={piece.tone} sizes="150px" />,
    })),
  );
  return (
    <section className="min-h-[70vh] px-5 pt-36 pb-24 md:px-10 md:pt-48">
      <Label className="mb-5">Cart</Label>
      <Title className="mb-12 text-[clamp(2.4rem,4.64vw,4.35rem)] leading-none">Your pieces.</Title>
      <CartView catalogue={catalogue} />
    </section>
  );
}
