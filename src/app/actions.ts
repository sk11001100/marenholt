"use server";

import { pieces } from "@/data/furniture";
import { createShopifyCheckout, isShopifyConfigured } from "@/lib/shopify";

export type EnquiryState = { sent: boolean; errors: string[] };
export type ClientPage = { number: string; title: string; updates: { date: string; text: string }[] };

const REQUIRED: Record<string, string[]> = {
  conversation: ["name", "email"],
  project: ["company", "email", "project"],
  application: ["name", "email"],
  contact: ["name", "email", "message"],
};

/** Validates a demo form on the server. The company is fictional, so nothing is stored or sent anywhere. */
export async function submitEnquiry(_previous: EnquiryState, formData: FormData): Promise<EnquiryState> {
  const required = REQUIRED[String(formData.get("kind"))] ?? [];
  const errors = required.filter((name) => !String(formData.get(name) ?? "").trim());
  const email = String(formData.get("email") ?? "");
  if (email && !/^\S+@\S+\.\S+$/.test(email)) errors.push("email");
  return { sent: errors.length === 0, errors };
}

/** The client page's text is only sent to the browser after the right word, so it isn't in the page source. */
export async function unlockClientPage(_previous: { error: boolean; page: ClientPage | null }, formData: FormData) {
  if (String(formData.get("password") ?? "").trim().toLowerCase() !== "seed") return { error: true, page: null };
  return {
    error: false,
    page: {
      number: "Atelier No. 201",
      title: "Your Seed Cabinet",
      updates: [
        { date: "12 March", text: "We chose the bog oak today. It came out of the peat on Lolland and is about 3,000 years old." },
        { date: "4 June", text: "The body is closed. Giovanni has started on the interior, and it will take most of the summer." },
        { date: "21 October", text: "The third chamber is finished. We'd like you to come and put your hand inside before we oil it." },
      ],
    },
  };
}

export async function startCheckout(lines: { slug: string; quantity: number }[]) {
  const valid = lines.filter((line) => pieces.some((piece) => piece.range === "collection" && piece.slug === line.slug) && Number.isInteger(line.quantity) && line.quantity > 0);
  if (!isShopifyConfigured()) {
    return { url: null, message: "This demo isn't connected to a Shopify store, and Marenholt is fictional, so nothing can really be bought." };
  }
  const url = await createShopifyCheckout(valid);
  return url ? { url, message: "" } : { url: null, message: "The checkout could not be started. Please try again." };
}
