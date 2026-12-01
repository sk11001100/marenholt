import type { Metadata } from "next";
import localFont from "next/font/local";
import { ViewTransition } from "react";
import { Intro, RevealObserver, SmoothScroll } from "@/components/motion";
import { Footer, Header } from "@/components/site-chrome";
import { FurnitureStrip } from "@/components/ui";
import { CartProvider } from "@/lib/cart";
import "./globals.css";

const archivo = localFont({ variable: "--font-archivo", src: "../fonts/archivo.woff2", weight: "100 900" });

export const metadata: Metadata = {
  title: { default: "Marenholt: furniture shaped by water, stone and wind", template: "%s | Marenholt" },
  description: "A fictional European furniture house: modern pieces whose shapes come from nature, one-of-a-kind hand-carved commissions, and furniture for large buildings.",
  // The company is invented, so this portfolio site stays out of search results.
  robots: { index: false, follow: false },
};

const earlyScript = `document.documentElement.classList.add('js');try{if(sessionStorage.getItem('marenholt-intro'))document.documentElement.classList.add('intro-skip')}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={archivo.variable}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: earlyScript }} />
      </head>
      <body className="min-h-dvh">
        <Intro />
        <SmoothScroll />
        <RevealObserver />
        <CartProvider>
          <Header />
          <ViewTransition default="page">
            <main>{children}</main>
          </ViewTransition>
          <Footer strip={<FurnitureStrip />} />
        </CartProvider>
      </body>
    </html>
  );
}
