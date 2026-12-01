import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AtelierPiece } from "@/components/piece-detail";
import { atelier, getPiece } from "@/data/furniture";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return atelier.map((piece) => ({ slug: piece.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const piece = getPiece("atelier", (await params).slug);
  return piece ? { title: `${piece.name}, No. ${piece.atelierNumber}`, description: piece.story } : {};
}

export default async function Page({ params }: Props) {
  const piece = getPiece("atelier", (await params).slug);
  if (!piece) notFound();
  return <AtelierPiece piece={piece} />;
}
