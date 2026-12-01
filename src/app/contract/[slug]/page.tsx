import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContractPiece } from "@/components/piece-detail";
import { contract, getPiece } from "@/data/furniture";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return contract.map((piece) => ({ slug: piece.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const piece = getPiece("contract", (await params).slug);
  return piece ? { title: piece.name, description: piece.story } : {};
}

export default async function Page({ params }: Props) {
  const piece = getPiece("contract", (await params).slug);
  if (!piece) notFound();
  return <ContractPiece piece={piece} />;
}
