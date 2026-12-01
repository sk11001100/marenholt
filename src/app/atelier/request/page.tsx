import type { Metadata } from "next";
import { EnquiryForm } from "@/components/interactive";
import { Label, Title } from "@/components/ui";
import { teams } from "@/data/company";

export const metadata: Metadata = { title: "Request a private conversation" };

export default function RequestPage() {
  const master = teams.find((team) => team.slug === "atelier-carvers")!.lead;
  return (
    <div className="min-h-dvh bg-tannin px-5 pt-36 pb-24 text-paper md:px-10 md:pt-48">
      <div className="grid gap-14 md:grid-cols-2">
        <div>
          <Label className="mb-6 opacity-70">Atelier</Label>
          <Title className="max-w-[10ch] text-[clamp(2.4rem,4.06vw,3.77rem)] leading-none">A private conversation.</Title>
          <p className="mt-8 max-w-[36ch] font-serif text-2xl leading-snug italic">
            You will speak with {master.name}, {master.role}. Tell us as little or as much as you like. It stays between us.
          </p>
        </div>
        <EnquiryForm
          kind="conversation"
          button="Send privately"
          fields={[
            { name: "name", label: "Your name", required: true },
            { name: "email", label: "Email", type: "email", required: true },
            { name: "room", label: "Where would it live?" },
            { name: "message", label: "What are you thinking of?", multiline: true },
          ]}
        />
      </div>
    </div>
  );
}
