"use client";

import localFont from "next/font/local";
import "./globals.css";

const archivo = localFont({ variable: "--font-archivo", src: "../fonts/archivo.woff2", weight: "100 900" });

/** Replaces the whole site when the shared layout itself fails, so it brings its own document, styles and font. */
export default function GlobalError({ error, retry }: { error: unknown; retry: () => void }) {
  console.error(error);

  return (
    <html lang="en" className={archivo.variable}>
      <body className="min-h-dvh bg-tannin text-paper">
        <title>Something went wrong | Marenholt</title>
        <main className="flex min-h-dvh flex-col justify-end px-5 pb-16 md:px-10">
          <p className="mb-5 text-sm font-medium opacity-70">Marenholt</p>
          <h1 className="max-w-[14ch] font-display text-[clamp(2.72rem,5.8vw,5.8rem)] leading-[0.94]">The site didn&apos;t open.</h1>
          <p className="mt-6 text-lg">It may work if you try again.</p>
          <div className="mt-8 flex flex-wrap gap-10 text-sm font-medium">
            <button type="button" onClick={retry} className="inline-flex cursor-pointer items-center gap-3 underline-offset-4 hover:underline">
              Try again <span aria-hidden="true">→</span>
            </button>
            {/* A full page load, because the app around a client link is what failed. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/" className="inline-flex items-center gap-3 underline-offset-4 hover:underline">
              Back to the beginning <span aria-hidden="true">→</span>
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
