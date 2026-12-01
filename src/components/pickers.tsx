"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ceo, teams } from "@/data/company";
import { Ripple } from "./ripple";

// Long enough that sweeping the pointer across a list doesn't flicker through every photo on the way.
const PICK_WAIT = 90;

function usePick() {
  const [picked, setPicked] = useState({ index: 0, changes: 0 });
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  const pick = (index: number) => {
    clearTimeout(timer.current);
    setPicked((current) => (current.index === index ? current : { index, changes: current.changes + 1 }));
  };
  const hover = (index: number) => {
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => pick(index), PICK_WAIT);
  };
  return { ...picked, pick, hover };
}

/** One photo at a time from a stack. A newly picked photo fades in with a ripple across it. */
function PickedPhoto({ photos, index, changes, ratio }: { photos: React.ReactNode[]; index: number; changes: number; ratio: string }) {
  return (
    <div className="relative overflow-hidden" style={{ aspectRatio: ratio }}>
      {photos.map((photo, photoIndex) => (
        <div key={photoIndex} aria-hidden={photoIndex !== index} className={`absolute inset-0 transition-opacity duration-500 ${photoIndex === index ? "opacity-100" : "pointer-events-none opacity-0"}`}>
          <Ripple pulse={photoIndex === index ? changes : 0}>{photo}</Ripple>
        </div>
      ))}
    </div>
  );
}

/** The teams as rows, each with a line as long as the team is large, beside one whole team photo. Phones get the same rows with a small photo each. */
export function TeamPicker({ photos, thumbs }: { photos: React.ReactNode[]; thumbs: React.ReactNode[] }) {
  const { index, changes, pick, hover } = usePick();
  const team = teams[index];
  const largest = Math.max(...teams.map((entry) => entry.people));

  return (
    <>
      <div className="hidden items-start gap-14 lg:grid lg:grid-cols-[3fr_2fr]">
        <ul className="border-t border-current/25">
          {teams.map((entry, entryIndex) => (
            <li key={entry.slug}>
              <Link href={`/about/teams/${entry.slug}`} onPointerEnter={() => hover(entryIndex)} onFocus={() => pick(entryIndex)} className="relative grid grid-cols-[3.5rem_1fr_auto] items-baseline gap-4 border-b border-current/25 py-2.5">
                <span className={`text-sm tabular-nums transition-opacity duration-300 ${entryIndex === index ? "" : "opacity-60"}`}>{entry.people}</span>
                <span className={`font-serif text-3xl transition-opacity duration-300 ${entryIndex === index ? "" : "opacity-55"}`}>{entry.name}</span>
                <span className={`text-sm transition-opacity duration-300 ${entryIndex === index ? "" : "opacity-60"}`}>{entry.lead.name}</span>
                <span aria-hidden="true" className={`absolute bottom-[-1px] left-0 h-0.5 transition-colors duration-300 ${entryIndex === index ? "bg-mark" : "bg-current"}`} style={{ width: `${(entry.people / largest) * 100}%` }} />
              </Link>
            </li>
          ))}
        </ul>
        <div className="sticky top-6">
          <PickedPhoto photos={photos} index={index} changes={changes} ratio="3 / 2" />
          <p className="mt-4 text-sm font-medium opacity-70">
            {team.people} people. {team.group} team. Led by {team.lead.name}
          </p>
          <p className="mt-2 leading-relaxed">{team.summary}</p>
          <Link href={`/about/teams/${team.slug}`} className="group mt-3 inline-flex gap-2 text-sm font-medium">
            <span className="link-grow">Meet the team</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>

      <ul className="border-t border-current/25 lg:hidden">
        {teams.map((entry, entryIndex) => (
          <li key={entry.slug} className="border-b border-current/25">
            <Link href={`/about/teams/${entry.slug}`} className="grid grid-cols-[6rem_1fr] items-center gap-4 py-3">
              <span className="relative block aspect-3/2 overflow-hidden">{thumbs[entryIndex]}</span>
              <span className="min-w-0">
                <span className="flex items-baseline justify-between gap-3">
                  <span className="font-serif text-xl leading-tight">{entry.name}</span>
                  <span className="text-sm tabular-nums">{entry.people}</span>
                </span>
                <span className="mt-0.5 block text-sm opacity-70">Led by {entry.lead.name}</span>
                <span aria-hidden="true" className="mt-2 block h-0.5 bg-current" style={{ width: `${(entry.people / largest) * 100}%` }} />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

const leaders = [
  { ...ceo, href: "#letter", more: "Read her letter" },
  ...teams.map((team) => ({ ...team.lead, href: `/about/teams/${team.slug}`, more: "Meet the team" })),
];

/** All the leaders' names as one block of large type beside one whole portrait, with that person's own words. Phones get a grid of portraits. */
export function LeaderPicker({ portraits, cards }: { portraits: React.ReactNode[]; cards: React.ReactNode[] }) {
  const { index, changes, pick, hover } = usePick();
  const leader = leaders[index];

  return (
    <>
      <div className="hidden items-start gap-14 lg:flex">
        <div className="w-[min(48dvh,34vw)] shrink-0">
          <PickedPhoto photos={portraits} index={index} changes={changes} ratio="2 / 3" />
        </div>
        <div className="min-w-0 flex-1">
          <ul className="flex flex-wrap gap-x-3 gap-y-0 font-display text-[clamp(1.9rem,3.1vw,3.4rem)] leading-[1.14]">
            {leaders.map((person, personIndex) => (
              <li key={person.name}>
                <Link href={person.href} onPointerEnter={() => hover(personIndex)} onFocus={() => pick(personIndex)} className={`transition-opacity duration-300 ${personIndex === index ? "" : "opacity-55 hover:opacity-80"}`}>
                  {person.name}
                </Link>
                {personIndex < leaders.length - 1 ? <span aria-hidden="true" className="ml-3 opacity-30">/</span> : null}
              </li>
            ))}
          </ul>
          <div className="mt-8 border-t border-current/25 pt-5">
            <p className="text-sm font-medium">
              {leader.role}. <span className="opacity-65">{leader.proof}.</span>
            </p>
            <blockquote className="mt-4 max-w-[46ch] text-2xl leading-snug">“{leader.message}”</blockquote>
            <Link href={leader.href} className="mt-5 inline-flex gap-2 text-sm font-medium">
              <span className="link-grow">{leader.more}</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>

      <ul className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 lg:hidden">
        {leaders.map((person, personIndex) => (
          <li key={person.name}>
            <Link href={person.href} className="group block">
              {cards[personIndex]}
              <span className="mt-3 block font-serif text-xl leading-tight">{person.name}</span>
              <span className="mt-1 block text-sm opacity-70">{person.role}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
