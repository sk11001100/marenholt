"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { rowItem, rowShare, shareOf } from "@/lib/rows";
import { prefersReducedMotion } from "./motion";

export type World = {
  name: string;
  shape: string;
  wood: string;
  naturePhoto: React.ReactNode;
  pieces: { name: string; href: string; ratio: string; photo: React.ReactNode }[];
  more: React.ReactNode;
};

/** The five elements of nature, one screen each, sliding sideways as the page scrolls. Each shows the natural form beside the furniture taken from it, at the same height. */
export function Worlds({ worlds }: { worlds: World[] }) {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLDivElement>(null);
  const last = worlds.length - 1;

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let current = 0;
    let frame = 0;
    const loop = () => {
      const box = section.current?.getBoundingClientRect();
      if (box) {
        const target = Math.min(1, Math.max(0, -box.top / (box.height - window.innerHeight)));
        current += (target - current) * 0.09;
        if (track.current) track.current.style.transform = `translate3d(${(-current * last * 100).toFixed(3)}vw, 0, 0)`;
        if (progress.current) progress.current.style.transform = `scaleX(${current.toFixed(4)})`;
      }
      frame = requestAnimationFrame(loop);
    };
    const nearby = new IntersectionObserver(
      ([entry]) => {
        cancelAnimationFrame(frame);
        frame = entry.isIntersecting ? requestAnimationFrame(loop) : 0;
      },
      { rootMargin: "20% 0px" },
    );
    if (section.current) nearby.observe(section.current);
    return () => {
      cancelAnimationFrame(frame);
      nearby.disconnect();
    };
  }, [last]);

  // A keyboard user tabbing to a link on another world is scrolled to that world.
  const showWorld = (index: number) => {
    const box = section.current?.getBoundingClientRect();
    if (!box || prefersReducedMotion()) return;
    window.scrollTo({ top: window.scrollY + box.top + (index / last) * (box.height - window.innerHeight) });
  };

  return (
    <section ref={section} aria-label="Five worlds of nature" className="worlds">
      <div className="worlds-view">
        <div ref={track} className="worlds-track">
          {worlds.map((world, index) => (
            <article key={world.name} data-wood={world.wood} onFocusCapture={() => showWorld(index)} className="relative flex min-h-dvh w-screen shrink-0 flex-col justify-center gap-4 overflow-hidden px-5 pt-6 pb-20 md:px-10">
              <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-2">
                <h2 className="font-display text-[min(9vw,12dvh)] leading-[0.86] whitespace-nowrap">{world.name}</h2>
                <div className="md:text-right">
                  <p className="mb-1 text-lg leading-tight font-medium md:text-2xl">{world.shape}</p>
                  {world.more}
                </div>
              </div>
              <div className="flex flex-col gap-1 md:flex-row" style={{ maxWidth: `calc(58dvh * ${world.pieces.reduce((sum, piece) => sum + shareOf(piece.ratio), shareOf("3 / 2"))})` }}>
                <div className={rowItem} style={rowShare("3 / 2")}>
                  {world.naturePhoto}
                  <p className="mt-2 text-sm font-medium opacity-70">In nature</p>
                </div>
                <div className="flex gap-1 md:contents">
                  {world.pieces.map((piece, position) => (
                    <Link key={piece.href} href={piece.href} prefetch className={`group block flex-1 ${rowItem}`} style={rowShare(piece.ratio)}>
                      {piece.photo}
                      <p className="mt-2 flex justify-between gap-4 text-sm font-medium">
                        <span className="link-grow">{piece.name}</span>
                        {position === world.pieces.length - 1 ? (
                          <span className="tabular-nums opacity-70">
                            {index + 1} / {worlds.length}
                          </span>
                        ) : null}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
        <div ref={progress} aria-hidden="true" className="absolute inset-x-0 top-0 hidden h-1 origin-left bg-current motion-safe:block" style={{ transform: "scaleX(0)" }} />
      </div>
    </section>
  );
}
