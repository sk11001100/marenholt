import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CollectionPiece } from "@/components/piece-detail";
import { collection, getPiece } from "@/data/furniture";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return collection.map((piece) => ({ slug: piece.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const piece = getPiece("collection", (await params).slug);
  return piece ? { title: piece.name, description: piece.story } : {};
}

export default async function Page({ params }: Props) {
  const piece = getPiece("collection", (await params).slug);
  if (!piece) notFound();
  return <CollectionPiece piece={piece} />;
}
