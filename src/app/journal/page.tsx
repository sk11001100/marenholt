import type { Metadata } from "next";
import Link from "next/link";
import { Frame, PageHeading } from "@/components/ui";
import { getArticles } from "@/lib/wordpress";

export const metadata: Metadata = { title: "Journal", description: "Notes from the workshop, the timber yard and the Atelier." };

const shortDate = (date: string) => new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default async function JournalPage() {
  const articles = await getArticles();
  return (
    <>
      <PageHeading label="Journal" title="Notes from the workshop." />
      <section className="px-5 pb-24 md:px-10 md:pb-36">
        <ul className="space-y-10 md:space-y-8">
          {articles.map((article) => (
            <li key={article.slug}>
              <Link href={`/journal/${article.slug}`} className="group grid items-center gap-6 md:grid-cols-[3fr_2fr] md:gap-14">
                <Frame image={article.image} alt={article.title} tone="walnut" ratio="3 / 2" sizes="(min-width: 768px) 60vw, 100vw" />
                <div>
                  <p className="text-sm font-medium opacity-65">
                    {shortDate(article.date)}. {article.author}
                  </p>
                  <h2 className="mt-3 font-display text-[clamp(1.8rem,3.4vw,3.23rem)] leading-[1.04]">
                    <span className="link-grow">{article.title}</span>
                  </h2>
                  <p className="mt-3 text-lg opacity-80">{article.dek}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
