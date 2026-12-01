import { cacheLife } from "next/cache";

const domain = process.env.SHOPIFY_STORE_DOMAIN;
const token = process.env.SHOPIFY_STOREFRONT_TOKEN;

export const isShopifyConfigured = () => Boolean(domain && token);

async function storefront<T>(query: string, variables: Record<string, unknown>): Promise<T> {
  const response = await fetch(`https://${domain}/api/2026-10/graphql.json`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Shopify-Storefront-Access-Token": token ?? "" },
    body: JSON.stringify({ query, variables }),
  });
  if (!response.ok) throw new Error(`Shopify responded with ${response.status}`);
  const { data, errors } = (await response.json()) as { data: T; errors?: { message: string }[] };
  if (errors?.length) throw new Error(errors[0].message);
  return data;
}

type ProductResult = {
  product: { variants: { nodes: { id: string; price: { amount: string } }[] } } | null;
};

const PRODUCT_QUERY = `query Product($handle: String!) {
  product(handle: $handle) { variants(first: 1) { nodes { id price { amount } } } }
}`;

/** Live price and variant for a Collection piece. Shopify handles match our piece slugs. */
async function getVariant(handle: string) {
  "use cache";
  cacheLife("minutes");
  const data = await storefront<ProductResult>(PRODUCT_QUERY, { handle });
  return data.product?.variants.nodes[0] ?? null;
}

/** The sample price is used when no store is connected, or if the store can't be reached. */
export async function getPrice(handle: string, samplePrice: number) {
  if (!isShopifyConfigured()) return samplePrice;
  try {
    const variant = await getVariant(handle);
    return variant ? Number(variant.price.amount) : samplePrice;
  } catch {
    return samplePrice;
  }
}

const CART_MUTATION = `mutation Cart($lines: [CartLineInput!]!) {
  cartCreate(input: { lines: $lines }) { cart { checkoutUrl } userErrors { message } }
}`;

export async function createShopifyCheckout(lines: { slug: string; quantity: number }[]) {
  try {
    const variants = await Promise.all(lines.map((line) => getVariant(line.slug)));
    const cartLines = lines.flatMap((line, index) => {
      const variant = variants[index];
      return variant ? [{ merchandiseId: variant.id, quantity: line.quantity }] : [];
    });
    const data = await storefront<{ cartCreate: { cart: { checkoutUrl: string } | null } }>(CART_MUTATION, { lines: cartLines });
    return data.cartCreate.cart?.checkoutUrl ?? null;
  } catch {
    return null;
  }
}
