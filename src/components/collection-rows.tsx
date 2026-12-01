"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { rowItem, rowShare, shareOf } from "@/lib/rows";

export type CollectionItem = {
  slug: string;
  name: string;
  shape: string;
  nature: string;
  type: string;
  price: string;
  href: string;
  ratio: string;
  card: React.ReactNode;
  thumb: React.ReactNode;
};

export type NatureGroup = { name: string; shape: string; photo: React.ReactNode };

const noSubscription = () => () => {};
// Roughly how many wide photos fit in one row before the photos get too small.
const ROW_SHARE = 4.2;

type Tile = { key: string; ratio: string; content: React.ReactNode };

/** Splits photos into rows of about equal width, so no row is left with one huge photo at the end. */
function toRows(tiles: Tile[]) {
  const total = tiles.reduce((sum, tile) => sum + shareOf(tile.ratio), 0);
  const count = Math.max(1, Math.ceil(total / ROW_SHARE - 0.25));
  const target = total / count;
  const rows: Tile[][] = [];
  let row: Tile[] = [];
  let width = 0;
  for (const tile of tiles) {
    row.push(tile);
    width += shareOf(tile.ratio);
    if (width >= target - 0.3 && rows.length < count - 1) {
      rows.push(row);
      row = [];
      width = 0;
    }
  }
  if (row.length) rows.push(row);
  return rows;
}

/** The Collection grouped by nature: each natural form opens its own rows of the furniture taken from it. */
export function CollectionRows({ items, natures, types, heading }: { items: CollectionItem[]; natures: NatureGroup[]; types: string[]; heading: React.ReactNode }) {
  // A link such as /collection?nature=Water sets the starting filter, and pages stay static.
  const fromLink = useSyncExternalStore(noSubscription, () => new URLSearchParams(window.location.search).get("nature"), () => null);
  const [picked, setNature] = useState<string | null>(null);
  const nature = picked ?? (natures.some((entry) => entry.name === fromLink) ? fromLink! : "All");
  const [type, setType] = useState("All");
  const [view, setView] = useState<"photos" | "list">("photos");

  const shown = items.filter((item) => (nature === "All" || item.nature === nature) && (type === "All" || item.type === type));
  const groups = natures.map((group) => ({ ...group, pieces: shown.filter((item) => item.nature === group.name) })).filter((group) => group.pieces.length);

  const filter = (label: string, options: string[], value: string, set: (next: string) => void) => (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1" role="group" aria-label={label}>
      <span className="w-14 opacity-55">{label}</span>
      {["All", ...options].map((option) => (
        <button key={option} type="button" aria-pressed={value === option} onClick={() => set(option)} className={`cursor-pointer transition-opacity duration-300 ${value === option ? "underline decoration-mark decoration-2 underline-offset-4" : "opacity-75 hover:opacity-100"}`}>
          {option}
        </button>
      ))}
    </div>
  );

  return (
    <section aria-label="Collection" className="px-5 pb-36 md:px-10 md:pb-44">
      <div className="pt-28 pb-8 md:pt-32">{heading}</div>

      <div className="z-20 mb-8 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 rounded-2xl bg-tannin/85 p-3 text-sm font-medium text-paper backdrop-blur-xl md:sticky md:top-3">
        <div className="space-y-1">
          {filter("Nature", natures.map((entry) => entry.name), nature, setNature)}
          {filter("Type", types, type, setType)}
        </div>
        <div className="flex items-center gap-4">
          <p className="tabular-nums opacity-70" aria-live="polite">
            {shown.length} {shown.length === 1 ? "piece" : "pieces"}
          </p>
          <div className="flex gap-1" role="group" aria-label="View">
            {(["photos", "list"] as const).map((option) => (
              <button key={option} type="button" aria-pressed={view === option} onClick={() => setView(option)} className={`cursor-pointer rounded-full px-3.5 py-1.5 capitalize transition-colors duration-300 ${view === option ? "bg-paper text-ink" : "hover:bg-paper/15"}`}>
                {option}
              </button>
            ))}
          </div>
        </div>
      </div>

      {view === "photos" ? (
        <div className="space-y-12">
          {groups.map((group) => {
            const rows = toRows([
              { key: group.name, ratio: "3 / 2", content: group.photo },
              ...group.pieces.map((item) => ({ key: item.slug, ratio: item.ratio, content: item.card })),
            ]);
            return (
              <section key={group.name} aria-label={group.name}>
                <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-6 border-t border-current/25 pt-3">
                  <h2 className="font-display text-[clamp(1.9rem,3.6vw,3.6rem)] leading-none">{group.name}</h2>
                  <p className="text-sm font-medium opacity-70">{group.shape}</p>
                </div>
                <div className="space-y-8">
                  {rows.map((row) => (
                    <div key={row[0].key} className="flex flex-col gap-8 md:flex-row md:gap-3" style={{ maxWidth: `calc(72dvh * ${row.reduce((sum, tile) => sum + shareOf(tile.ratio), 0)})` }}>
                      {row.map((tile) => (
                        <div key={tile.key} className={rowItem} style={rowShare(tile.ratio)}>
                          {tile.content}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      ) : (
        <ul className="border-t border-current/25">
          {shown.map((item) => (
            <li key={item.slug} className="border-b border-current/25">
              <Link href={item.href} prefetch className="group grid grid-cols-[4.5rem_1fr_auto] items-center gap-x-5 py-3 md:grid-cols-[7rem_2fr_2fr_1fr_auto]">
                <span className="flex justify-center">
                  <span className="relative block h-12 overflow-hidden md:h-[4.67rem]" style={{ aspectRatio: item.ratio }}>
                    {item.thumb}
                  </span>
                </span>
                <span className="font-serif text-2xl leading-tight md:text-3xl">
                  <span className="link-grow">{item.name}</span>
                </span>
                <span className="hidden text-sm opacity-70 md:block">{item.shape}</span>
                <span className="hidden text-sm opacity-70 md:block">
                  {item.nature}. {item.type}
                </span>
                <span className="text-sm tabular-nums">{item.price}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}

      {shown.length === 0 ? <p className="py-16 text-lg">Nothing in this combination yet. Try another type or element.</p> : null}
    </section>
  );
}
