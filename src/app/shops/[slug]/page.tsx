import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WoodTint } from "@/components/motion";
import { Arrow, Frame, Label, PieceCard, Spec, Title } from "@/components/ui";
import { getShop, shops } from "@/data/company";
import { pieces } from "@/data/furniture";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return shops.map((shop) => ({ slug: shop.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const shop = getShop((await params).slug);
  return shop ? { title: `${shop.city} shop`, description: shop.text } : {};
}

export default async function ShopPage({ params }: Props) {
  const shop = getShop((await params).slug);
  if (!shop) notFound();
  const featured = pieces.find((piece) => piece.slug === shop.features);
  return (
    <div data-wood={featured?.tone}>
      <WoodTint />
      <section className="grid items-start gap-10 px-5 pt-28 pb-14 md:grid-cols-[3fr_2fr] md:gap-14 md:px-10 md:pt-32 md:pb-20">
        <Frame image={shop.image} alt={`Inside the ${shop.city} shop`} tone="oak" name={`shop-${shop.slug}`} priority sizes="(min-width: 768px) 60vw, 100vw" />
        <div>
          <Label className="mb-4">Our shop in</Label>
          <Title className="text-[clamp(2.4rem,4.5vw,4.13rem)] leading-none">{shop.city}</Title>
          <p className="mt-6 max-w-[46ch] text-lg leading-relaxed">{shop.text}</p>
          <Arrow href="/contact" className="mt-8">
            Book a visit
          </Arrow>
          <div className="mt-10">
            <Spec
              rows={[
                ["Where", shop.place],
                ["Open", shop.hours],
                ["Advisers", `${shop.advisers} sales and interior advisers`],
                ["Services", "Sample furniture, wood library, home measuring"],
              ]}
            />
          </div>
        </div>
      </section>
      {featured ? (
        <section className="px-5 pb-24 md:px-10 md:pb-36">
          <Label as="h2" className="mb-6 border-t border-current/25 pt-4">
            On show now
          </Label>
          <div className="md:w-1/3">
            <PieceCard piece={featured} sizes="(min-width: 768px) 33vw, 100vw" />
          </div>
        </section>
      ) : null}
    </div>
  );
}
