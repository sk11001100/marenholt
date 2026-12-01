import type { Metadata } from "next";
import Link from "next/link";
import { Arrow, Frame, PageHero } from "@/components/ui";
import { workshops } from "@/data/company";

export const metadata: Metadata = { title: "Workshops", description: "Visit the machine hall, the makers' workshop, the Atelier room and the timber yard on Funen." };

export default function WorkshopsPage() {
  return (
    <>
      <PageHero label="Workshops. Funen, Denmark" title="Come and see where it's made." intro="Shops are for putting your hand on the furniture. Our four workshops on the south coast of Funen are for seeing how it gets there. Visits are free, and someone who works there shows you round." image="story/funen-workshop-today" alt="The Marenholt workshops on Funen" tone="oak" />
      <section className="px-5 pb-36 md:px-10 md:pb-44">
        <ul className="grid items-start gap-x-3 gap-y-8 md:grid-cols-2">
          {workshops.map((workshop) => (
            <li key={workshop.slug}>
              <Link href={`/workshops/${workshop.slug}`} prefetch className="group block">
                <Frame image={workshop.image} alt={workshop.name} tone={workshop.tone} name={`workshop-${workshop.slug}`} sizes="(min-width: 768px) 50vw, 100vw" />
                <h2 className="mt-3 font-display text-[clamp(1.9rem,3vw,3rem)] leading-none">
                  <span className="link-grow">{workshop.name}</span>
                </h2>
                <p className="mt-2 text-sm opacity-75">{workshop.makes}</p>
              </Link>
            </li>
          ))}
        </ul>
        <Arrow href="/shops" className="mt-10">
          Or visit one of our four shops
        </Arrow>
      </section>
    </>
  );
}
