import type { Metadata } from "next";
import { ClientPageGate } from "@/components/interactive";
import { Label, Title } from "@/components/ui";

export const metadata: Metadata = { title: "Private client page" };

export default function PrivatePage() {
  return (
    <div className="min-h-dvh bg-tannin px-5 pt-36 pb-24 text-paper md:px-10 md:pt-48">
      <Label className="mb-6 opacity-70">Atelier clients</Label>
      <Title className="mb-14 max-w-[10ch] text-[clamp(2.4rem,4.06vw,3.77rem)] leading-none">Your piece, in progress.</Title>
      <ClientPageGate />
    </div>
  );
}
