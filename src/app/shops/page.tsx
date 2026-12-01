import type { Metadata } from "next";
import Link from "next/link";
import { Arrow, Frame, PageHeading } from "@/components/ui";
import { shops } from "@/data/company";

export const metadata: Metadata = { title: "Shops", description: "See and touch our sample furniture in Copenhagen, Paris, Milan and Vienna." };

export default function ShopsPage() {
  return (
    <>
      <PageHeading label="Shops" title="Put your hand on it." intro="Nobody should have to imagine how this wood feels. Each of our four shops has sample furniture, a wood library and advisers who'll come and measure your rooms." />
      <section className="px-5 pb-24 md:px-10 md:pb-36">
        <ul className="grid items-start gap-x-3 gap-y-8 md:grid-cols-2">
          {shops.map((shop, index) => (
            <li key={shop.slug}>
              <Link href={`/shops/${shop.slug}`} prefetch className="group block">
                <Frame image={shop.image} alt={`Inside the ${shop.city} shop`} tone={index % 2 ? "walnut" : "oak"} ratio="3 / 2" name={`shop-${shop.slug}`} sizes="(min-width: 768px) 50vw, 100vw" />
                <h2 className="mt-3 font-display text-[clamp(1.8rem,3.4vw,3.23rem)] leading-none">
                  <span className="link-grow">{shop.city}</span>
                </h2>
                <p className="mt-2 text-sm opacity-75">{shop.place}</p>
              </Link>
            </li>
          ))}
        </ul>
        <Arrow href="/workshops" className="mt-10">
          See where it&apos;s made: our four workshops on Funen
        </Arrow>
      </section>
    </>
  );
}
