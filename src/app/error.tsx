"use client";

import Link from "next/link";
import { useEffect } from "react";

/** Takes the place of a page that failed, while the header and footer stay. Trying again asks for the page once more. */
export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="flex min-h-dvh flex-col justify-end bg-tannin px-5 pb-16 text-paper md:px-10">
      <p className="mb-5 text-sm font-medium opacity-70">Something went wrong</p>
      <h1 className="max-w-[14ch] font-display text-[clamp(2.72rem,5.8vw,5.8rem)] leading-[0.94]">This page didn&apos;t open.</h1>
      <p className="mt-6 text-lg">It may work if you try again.</p>
      <div className="mt-8 flex flex-wrap gap-10 text-sm font-medium">
        <button type="button" onClick={retry} className="group inline-flex cursor-pointer items-center gap-3">
          <span className="link-grow">Try again</span>
          <span aria-hidden="true">→</span>
        </button>
        <Link href="/" className="group inline-flex items-center gap-3">
          <span className="link-grow">Back to the beginning</span>
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
