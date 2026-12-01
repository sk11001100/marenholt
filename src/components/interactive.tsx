"use client";

import Link from "next/link";
import { useActionState, useRef, useState } from "react";
import { startCheckout, submitEnquiry, unlockClientPage, type ClientPage, type EnquiryState } from "@/app/actions";
import { useCart } from "@/lib/cart";
import { euros } from "@/data/furniture";

/** One image split by a line you drag. A real range input underneath gives touch and keyboard control for free. */
export function CompareSlider({ left, right, label }: { left: React.ReactNode; right: React.ReactNode; label: string }) {
  const box = useRef<HTMLDivElement>(null);

  return (
    <div ref={box} className="relative h-dvh min-h-[560px] overflow-hidden text-paper" style={{ "--split": "50%" } as React.CSSProperties}>
      <div className="absolute inset-0">{right}</div>
      <div className="absolute inset-0" style={{ clipPath: "inset(0 calc(100% - var(--split)) 0 0)" }}>
        {left}
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-px bg-paper" style={{ left: "var(--split)" }}>
        <span className="absolute top-1/2 left-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-paper text-lg text-ink">↔</span>
      </div>
      <input
        type="range"
        min={4}
        max={96}
        defaultValue={50}
        aria-label={label}
        onInput={(event) => box.current?.style.setProperty("--split", `${event.currentTarget.value}%`)}
        className="absolute inset-0 size-full cursor-ew-resize touch-pan-y opacity-0"
      />
    </div>
  );
}

export function MakingSwitch({
  routes,
}: {
  routes: { key: string; label: string; title: string; summary: string; image: React.ReactNode; steps: { title: string; text: string }[] }[];
}) {
  const [active, setActive] = useState(routes[0].key);
  return (
    <div>
      <div className="mb-10 inline-flex border border-current/40 p-1" role="tablist" aria-label="Way of making">
        {routes.map((route) => (
          <button
            key={route.key}
            type="button"
            role="tab"
            aria-selected={active === route.key}
            onClick={() => setActive(route.key)}
            className={`cursor-pointer px-6 py-2 text-sm font-medium transition-colors duration-500 ${active === route.key ? "bg-current" : ""}`}
          >
            <span className={active === route.key ? "text-paper" : ""}>{route.label}</span>
          </button>
        ))}
      </div>
      <div className="relative grid">
        {routes.map((route) => (
          <div
            key={route.key}
            role="tabpanel"
            aria-hidden={active !== route.key}
            className={`col-start-1 row-start-1 grid gap-8 transition-opacity duration-700 md:grid-cols-2 md:gap-14 ${active === route.key ? "opacity-100" : "pointer-events-none opacity-0"}`}
          >
            <div className="relative aspect-[3/2] overflow-hidden">{route.image}</div>
            <div>
              <h3 className="font-serif text-4xl md:text-5xl">{route.title}</h3>
              <p className="mt-3 max-w-[40ch] text-lg">{route.summary}</p>
              <ol className="mt-8 border-t border-current/25">
                {route.steps.map((step, index) => (
                  <li key={step.title} className="grid grid-cols-[2.5rem_1fr] gap-2 border-b border-current/25 py-4">
                    <span className="text-sm tabular-nums opacity-60">{index + 1}</span>
                    <p>
                      <strong className="font-medium">{step.title}.</strong> {step.text}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AddToCart({ slug }: { slug: string }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  return (
    <div className="flex flex-wrap items-center gap-5">
      <button
        type="button"
        onClick={() => {
          add(slug);
          setAdded(true);
        }}
        className="cursor-pointer bg-(--on-surface) px-8 py-4 text-sm font-medium text-(--surface) transition-colors duration-500 hover:bg-mark hover:text-paper"
      >
        Add to cart
      </button>
      <p aria-live="polite" className="text-sm">
        {added ? (
          <Link href="/cart">
            <span className="link-grow">Added. View cart →</span>
          </Link>
        ) : (
          "Free delivery and installation"
        )}
      </p>
    </div>
  );
}

export function CartView({ catalogue }: { catalogue: { slug: string; name: string; price: number; href: string; image: React.ReactNode }[] }) {
  const { lines, setQuantity } = useCart();
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);
  const rows = lines.flatMap((line) => {
    const item = catalogue.find((entry) => entry.slug === line.slug);
    return item ? [{ ...item, quantity: line.quantity }] : [];
  });
  const total = rows.reduce((sum, row) => sum + row.price * row.quantity, 0);

  if (rows.length === 0) {
    return (
      <div className="py-10">
        <p className="mb-6 text-lg">Your cart is empty.</p>
        <Link href="/collection" className="text-sm font-medium">
          <span className="link-grow">See the Collection →</span>
        </Link>
      </div>
    );
  }

  const checkout = async () => {
    setPending(true);
    setMessage("");
    const result = await startCheckout(lines);
    setPending(false);
    if (result.url) window.location.href = result.url;
    else setMessage(result.message);
  };

  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_22rem]">
      <ul className="border-t border-current/25">
        {rows.map((row) => (
          <li key={row.slug} className="grid grid-cols-[6rem_1fr_auto] items-center gap-5 border-b border-current/25 py-4 md:grid-cols-[9rem_1fr_auto]">
            <div className="relative aspect-square overflow-hidden">{row.image}</div>
            <div>
              <Link href={row.href} className="font-serif text-2xl md:text-3xl">
                <span className="link-grow">{row.name}</span>
              </Link>
              <div className="mt-3 flex items-center gap-3 text-sm tabular-nums">
                <button type="button" aria-label={`Remove one ${row.name}`} onClick={() => setQuantity(row.slug, row.quantity - 1)} className="size-7 cursor-pointer border border-current/40">
                  −
                </button>
                <span aria-label="Quantity">{row.quantity}</span>
                <button type="button" aria-label={`Add one ${row.name}`} onClick={() => setQuantity(row.slug, row.quantity + 1)} className="size-7 cursor-pointer border border-current/40">
                  +
                </button>
              </div>
            </div>
            <p className="text-sm tabular-nums">{euros(row.price * row.quantity)}</p>
          </li>
        ))}
      </ul>
      <aside>
        <div className="flex justify-between border-b border-current/25 pb-3 text-sm">
          <span>Delivery and installation</span>
          <span>Free</span>
        </div>
        <div className="flex items-baseline justify-between py-4">
          <span className="text-sm font-medium">Total</span>
          <span className="text-3xl font-light tracking-tight">{euros(total)}</span>
        </div>
        <button type="button" onClick={checkout} disabled={pending} className="w-full cursor-pointer bg-ink px-8 py-4 text-sm font-medium text-paper transition-colors duration-500 hover:bg-mark disabled:opacity-50">
          {pending ? "Preparing…" : "Checkout"}
        </button>
        <p aria-live="polite" className="mt-4 text-sm">
          {message}
        </p>
      </aside>
    </div>
  );
}

const fieldClass = "w-full border-b border-current/40 bg-transparent py-3 text-lg outline-none transition-colors duration-300 focus:border-mark";

export function EnquiryForm({
  kind,
  fields,
  button,
}: {
  kind: string;
  fields: { name: string; label: string; type?: string; multiline?: boolean; required?: boolean }[];
  button: string;
}) {
  const [state, action, pending] = useActionState<EnquiryState, FormData>(submitEnquiry, { sent: false, errors: [] });

  if (state.sent) {
    return (
      <div role="status" className="border-t border-current/30 py-8">
        <p className="font-serif text-4xl">Thank you.</p>
        <p className="mt-3 max-w-[50ch] text-lg">In a real company, someone would reply within two working days. Marenholt is fictional, so this demo form did not save or send what you typed.</p>
      </div>
    );
  }

  return (
    <form action={action} className="max-w-2xl space-y-7" noValidate>
      <input type="hidden" name="kind" value={kind} />
      {fields.map((field) => (
        <div key={field.name}>
          <label htmlFor={field.name} className="text-sm font-medium opacity-70">
            {field.label}
            {field.required ? " *" : ""}
          </label>
          {field.multiline ? (
            <textarea id={field.name} name={field.name} rows={4} required={field.required} className={fieldClass} data-lenis-prevent />
          ) : (
            <input id={field.name} name={field.name} type={field.type ?? "text"} required={field.required} className={fieldClass} />
          )}
          {state.errors.includes(field.name) ? <p className="mt-2 text-sm text-mark">Please fill this in correctly.</p> : null}
        </div>
      ))}
      <p className="text-sm opacity-65">This is a demo. Please don&apos;t enter real personal details. Nothing is saved or sent.</p>
      <button type="submit" disabled={pending} className="cursor-pointer bg-current px-8 py-4 text-sm font-medium transition-opacity duration-300 disabled:opacity-50">
        <span className="invert">{pending ? "Sending…" : button}</span>
      </button>
    </form>
  );
}

export function ClientPageGate() {
  const [state, action, pending] = useActionState<{ error: boolean; page: ClientPage | null }, FormData>(unlockClientPage, { error: false, page: null });

  if (state.page) {
    return (
      <div className="max-w-3xl">
        <p className="text-sm font-medium opacity-65">{state.page.number}</p>
        <h2 className="mt-3 font-serif text-5xl md:text-7xl">{state.page.title}</h2>
        <ol className="mt-10 border-t border-paper/25">
          {state.page.updates.map((update) => (
            <li key={update.date} className="grid gap-2 border-b border-paper/25 py-5 md:grid-cols-[9rem_1fr]">
              <span className="text-sm tabular-nums opacity-65">{update.date}</span>
              <p className="font-serif text-xl italic">{update.text}</p>
            </li>
          ))}
        </ol>
      </div>
    );
  }

  return (
    <form action={action} className="max-w-md space-y-6">
      <div>
        <label htmlFor="password" className="text-sm font-medium opacity-70">
          Your private word
        </label>
        <input id="password" name="password" type="password" autoComplete="off" className={fieldClass} />
        {state.error ? <p className="mt-2 text-sm text-mark">That isn&apos;t the word we gave you.</p> : null}
      </div>
      <button type="submit" disabled={pending} className="cursor-pointer border border-paper/50 px-8 py-4 text-sm font-medium transition-colors duration-500 hover:bg-paper hover:text-tannin">
        Open
      </button>
      <p className="text-sm opacity-65">For this demo, the word is “seed”.</p>
    </form>
  );
}
