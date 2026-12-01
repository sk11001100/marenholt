import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Arrow, PageHero } from "@/components/ui";
import { getArticles } from "@/lib/wordpress";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getArticles()).map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = (await getArticles()).find((entry) => entry.slug === slug);
  return article ? { title: article.title, description: article.dek } : {};
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = (await getArticles()).find((entry) => entry.slug === slug);
  if (!article) notFound();
  return (
    <article>
      <PageHero label={`Journal. ${article.author}`} title={article.title} intro={article.dek} image={article.image} alt={article.title} tone="walnut" />
      <div className="px-5 pb-36 md:ml-[33%] md:px-10 md:pb-44">
        <div className="max-w-[60ch] space-y-6">
          {article.body.map((paragraph) => (
            <p key={paragraph} className="font-serif text-xl leading-relaxed md:text-2xl">
              {paragraph}
            </p>
          ))}
        </div>
        <Arrow href="/journal" className="mt-12">
          All notes
        </Arrow>
      </div>
    </article>
  );
}
