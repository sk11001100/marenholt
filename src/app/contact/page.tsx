import type { Metadata } from "next";
import Link from "next/link";
import { EnquiryForm } from "@/components/interactive";
import { Label, Title } from "@/components/ui";

export const metadata: Metadata = { title: "Contact" };

const routes = [
  { href: "/atelier/request", label: "A one-of-a-kind piece" },
  { href: "/contract/enquiry", label: "A building project" },
  { href: "/shops", label: "Visit a shop" },
  { href: "/workshops", label: "Visit a workshop" },
  { href: "/careers", label: "Work with us" },
];

export default function ContactPage() {
  return (
    <section className="grid gap-14 px-5 pt-28 pb-36 md:grid-cols-2 md:px-10 md:pt-32 md:pb-44">
      <div>
        <Label className="mb-6">Contact</Label>
        <Title className="max-w-[10ch] text-[clamp(2.56rem,4.64vw,4.35rem)] leading-[0.98]">Come and see us.</Title>
        <ul className="mt-8 border-t border-current/25">
          {routes.map((route) => (
            <li key={route.href} className="border-b border-current/25">
              <Link href={route.href} className="flex items-baseline justify-between py-3">
                <span className="link-grow font-serif text-2xl">{route.label}</span>
                <span aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <EnquiryForm
        kind="contact"
        button="Send message"
        fields={[
          { name: "name", label: "Your name", required: true },
          { name: "email", label: "Email", type: "email", required: true },
          { name: "message", label: "Your message", multiline: true, required: true },
        ]}
      />
    </section>
  );
}
