import { cacheLife } from "next/cache";
import { articles as sampleArticles, jobs as sampleJobs, type Article, type Job } from "@/data/company";

const endpoint = process.env.WORDPRESS_GRAPHQL_URL;

async function wpQuery<T>(query: string): Promise<T> {
  const response = await fetch(endpoint ?? "", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query }),
  });
  if (!response.ok) throw new Error(`WordPress responded with ${response.status}`);
  const { data, errors } = (await response.json()) as { data: T; errors?: { message: string }[] };
  if (errors?.length) throw new Error(errors[0].message);
  return data;
}

type WpPost = { slug: string; title: string; date: string; excerpt: string; content: string; author: { node: { name: string } } };

const stripTags = (html: string) => html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

function toArticle(post: WpPost): Article {
  return {
    slug: post.slug,
    title: post.title,
    dek: stripTags(post.excerpt),
    date: post.date.slice(0, 10),
    author: post.author.node.name,
    image: `journal/${post.slug}`,
    body: post.content.split(/<\/p>/).map(stripTags).filter(Boolean),
  };
}

/** Journal posts from WordPress, or the sample articles when no WordPress site is connected. */
export async function getArticles(): Promise<Article[]> {
  "use cache";
  cacheLife("hours");
  if (!endpoint) return sampleArticles;
  try {
    const data = await wpQuery<{ posts: { nodes: WpPost[] } }>(`{
      posts(first: 50) { nodes { slug title date excerpt content author { node { name } } } }
    }`);
    return data.posts.nodes.map(toArticle);
  } catch {
    return sampleArticles;
  }
}

/** Jobs come from a "job" custom post type whose fields are stored as JSON in the post content. */
export async function getJobs(): Promise<Job[]> {
  "use cache";
  cacheLife("hours");
  if (!endpoint) return sampleJobs;
  try {
    const data = await wpQuery<{ jobs: { nodes: { slug: string; title: string; content: string }[] } }>(`{
      jobs(first: 50) { nodes { slug title content(format: RAW) } }
    }`);
    return data.jobs.nodes.map((job) => ({ ...(JSON.parse(job.content) as Omit<Job, "slug" | "title">), slug: job.slug, title: job.title }));
  } catch {
    return sampleJobs;
  }
}
