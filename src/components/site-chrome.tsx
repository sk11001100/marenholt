"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { workshops } from "@/data/company";
import { useCart } from "@/lib/cart";
import { Crest, Wordmark } from "./brand";
import { WaveEdge } from "./motion";

const mainLinks = [
  { href: "/collection", label: "Collection", note: "To buy" },
  { href: "/atelier", label: "Atelier", note: "Made once" },
  { href: "/contract", label: "Contract", note: "Buildings" },
  { href: "/about", label: "About", note: "Who we are" },
  { href: "/careers", label: "Careers", note: "Join us" },
];
const otherLinks = [
  { href: "/about/teams", label: "Teams" },
  { href: "/about/how-we-work", label: "How we work" },
  { href: "/about/machine-room", label: "Machine room" },
  { href: "/about/forests", label: "Our forests" },
  { href: "/wood-library", label: "Wood library" },
  { href: "/shops", label: "Shops" },
  { href: "/workshops", label: "Workshops" },
  { href: "/journal", label: "Journal" },
  { href: "/contact", label: "Contact" },
];

// Pages that open on a dark background or a photograph, where the top logo has to be light.
const darkTops = ["/", "/about", "/atelier", "/atelier/private", "/atelier/request", "/careers"];

export function Header() {
  const pathname = usePathname();
  // The menu remembers which page it was opened on, so going to a new page closes it.
  const [openedOn, setOpenedOn] = useState<string | null>(null);
  const open = openedOn === pathname;
  const setOpen = (next: boolean) => setOpenedOn(next ? pathname : null);
  const { count } = useCart();

  useEffect(() => {
    document.documentElement.classList.toggle("lenis-stopped", open);
    if (!open) return;
    const close = (event: KeyboardEvent) => event.key === "Escape" && setOpenedOn(null);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  return (
    <>
      {/* The large logo stays at the top of the page and scrolls away. The small one in the bar stays on screen. */}
      <header className="absolute top-5 left-5 z-30 md:top-7 md:left-10">
        <Link href="/" aria-label="Marenholt, home" className={`flex items-center gap-3.5 ${darkTops.includes(pathname) ? "text-paper" : "text-(--on-surface)"}`}>
          <Crest className="h-9 w-auto md:h-11" />
          <Wordmark className="h-3.5 w-auto md:h-[1.125rem]" title="" />
        </Link>
      </header>

      <nav aria-label="Site" className="pointer-events-none fixed inset-x-0 bottom-3 z-50 flex justify-center px-3 md:bottom-5">
        <div className="pointer-events-auto flex items-center gap-0.5 rounded-full border border-paper/15 bg-tannin/80 p-1.5 text-sm font-medium text-paper backdrop-blur-xl">
          <Link href="/" aria-label="Marenholt, home" className="flex items-center gap-2.5 rounded-full px-3 py-2 transition-colors duration-300 hover:bg-paper/15">
            <Crest className="h-5 w-auto" />
            <Wordmark className="hidden h-2.5 w-auto sm:block" title="" />
          </Link>
          <div className="hidden items-center gap-0.5 lg:flex">
            {mainLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={pathname.startsWith(link.href) ? "page" : undefined}
                className={`rounded-full px-3.5 py-2 transition-colors duration-300 ${pathname.startsWith(link.href) ? "bg-paper text-ink" : "hover:bg-paper/15"}`}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <Link href="/cart" className="rounded-full px-3.5 py-2 tabular-nums transition-colors duration-300 hover:bg-paper/15">
            Cart ({count})
          </Link>
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="site-menu" className="cursor-pointer rounded-full bg-paper px-4 py-2 text-ink transition-colors duration-300 hover:bg-mark">
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </nav>

      <nav
        id="site-menu"
        data-open={open}
        data-lenis-prevent
        aria-hidden={!open}
        inert={!open}
        className="fixed inset-0 z-40 flex flex-col justify-end overflow-y-auto bg-tannin px-5 pt-16 pb-24 text-paper transition-[clip-path] duration-[900ms] ease-tide md:px-10"
        style={{ clipPath: open ? "inset(0 0 0 0)" : "inset(100% 0 0 0)" }}
      >
        <ul>
          {mainLinks.map((link, index) => (
            <li key={link.href} className="overflow-hidden border-b border-paper/15">
              <Link href={link.href} className="menu-link group flex items-baseline justify-between py-2" style={{ "--i": index } as React.CSSProperties}>
                <span className="font-display text-[clamp(2.6rem,9vh,6.5rem)] leading-[1.05] transition-transform duration-700 ease-tide group-hover:translate-x-4">{link.label}</span>
                <span className="text-sm font-medium opacity-60">{link.note}</span>
              </Link>
            </li>
          ))}
        </ul>
        <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-2 text-sm font-medium">
          {otherLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href}>
                <span className="link-grow">{link.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}

export function Footer({ strip }: { strip: React.ReactNode }) {
  return (
    <footer className="relative bg-tannin px-5 pt-20 pb-24 text-paper md:px-10">
      <WaveEdge color="var(--color-tannin)" small className="-top-20 md:-top-34" />
      <div className="grid gap-10 text-sm font-medium sm:grid-cols-2 md:grid-cols-5">
        <div>
          <p className="mb-4 opacity-55">Furniture</p>
          <ul className="space-y-2">
            {mainLinks.slice(0, 3).map((link) => (
              <li key={link.href}>
                <Link href={link.href}>
                  <span className="link-grow">{link.label}</span>
                </Link>
              </li>
            ))}
            <li>
              <Link href="/wood-library">
                <span className="link-grow">Wood library</span>
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="mb-4 opacity-55">Company</p>
          <ul className="space-y-2">
            {otherLinks.slice(0, 4).map((link) => (
              <li key={link.href}>
                <Link href={link.href}>
                  <span className="link-grow">{link.label}</span>
                </Link>
              </li>
            ))}
            <li>
              <Link href="/careers">
                <span className="link-grow">Careers</span>
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="mb-4 opacity-55">Shops</p>
          <ul className="space-y-2">
            {["Copenhagen", "Paris", "Milan", "Vienna"].map((city) => (
              <li key={city}>
                <Link href={`/shops/${city.toLowerCase()}`}>
                  <span className="link-grow">{city}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-4 opacity-55">Workshops</p>
          <ul className="space-y-2">
            {workshops.map((workshop) => (
              <li key={workshop.slug}>
                <Link href={`/workshops/${workshop.slug}`}>
                  <span className="link-grow">{workshop.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-4 opacity-55">Promise</p>
          <p className="leading-relaxed normal-case tracking-normal">Delivery and installation are free on every piece, everywhere, by our own people.</p>
        </div>
      </div>
      <div className="-mx-5 mt-14 md:-mx-10">{strip}</div>
      <p className="mt-8 max-w-[70ch] text-xs leading-relaxed opacity-60">
        Marenholt is a fictional company created as a design and development portfolio project. Its people, products, prices, shops and jobs are invented, and nothing on this site can really be bought or applied for.
      </p>
    </footer>
  );
}
