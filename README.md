# Marenholt

A portfolio website for a fictional European luxury furniture company. The company, its people, products, prices, shops and jobs are all invented. The site is excluded from search engines, and its forms and checkout don't take real orders or applications.

The idea behind the brand is that nature decides the shape of the furniture: wardrobe doors that ripple like waves, a table cut through like a canyon.

**Stack:** Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS 4, Shopify Storefront API and WordPress (WPGraphQL).

## Run it

```bash
npm install
npm run dev
```

No accounts are needed. Without connection settings, the site uses the sample content in `src/data`.

To connect real services, copy `.env.example` to `.env.local` and fill it in.

## Technical decisions

**One system for each kind of content.** Only Collection pieces can be bought, so only they use Shopify, for live prices and checkout. WordPress supplies the Journal and jobs, so non-developers can edit them. Atelier and Contract work is sold through conversation, so those pages use enquiry forms instead of a cart.

**Services are optional.** `src/lib/shopify.ts` and `src/lib/wordpress.ts` fall back to sample data if a service isn't configured or can't be reached. A CMS outage can't take the site down, and a reviewer can run the project with no setup.

**Pages are prerendered.** All pages are built ahead of time. External data uses `"use cache"` with a set lifetime, so pages stay fast and still update.

**Motion uses the lightest suitable tool.**

| Effect | How it's built |
|---|---|
| Photo gliding from a card into its page | React `<ViewTransition>` with a shared name |
| Opening Crest animation | CSS, with an SVG mask following each stroke's centre line |
| Water ripple across a photo | A small WebGL shader, with a canvas that only exists while a ripple is alive |
| Section edges that swell with scroll speed | SVG paths updated in `requestAnimationFrame` while on screen |
| Page colour that follows the wood on screen | Registered CSS `@property` colours, so the browser fades between them |
| Five worlds sliding sideways | A sticky section moved by the scroll position, which simply stacks without scripts or motion |
| Team and leader lists whose photo changes with a ripple | A stack of whole photos that fade, with a `pulse` value on `Ripple`. Touch screens get a plain list or grid of the same links |
| Machine and hand comparison | CSS `clip-path` driven by a real range input, so touch and keyboard work |
| Wave lines that react to the pointer | Canvas, paused when off screen |
| Small furniture photos moving in one line in the footer | A CSS animation over two copies of the row, with one row to scroll by hand under reduced motion |
| Scroll reveals | One shared `IntersectionObserver` plus CSS transitions |
| Weighted scrolling | Lenis, the only animation dependency |

Every effect respects `prefers-reduced-motion`, and content stays visible if scripts don't run.

**Lists are generated from data.** The team list draws each team's line from its size in `src/data/company.ts`, and the workshop pages come from the same file. The Collection splits each nature group into rows of about equal width in the browser, so filtering rebuilds them without leaving a huge photo alone at the end.

**The private client page checks on the server.** Its content only reaches the browser after a server action accepts the password, so it isn't in the page source. This demo uses one published password. A real version would need per-client accounts.

**Failures stay inside the site.** An unknown address gets a 404 page in the site's style. If a page fails while loading, `error.tsx` shows a message with a button to try again, and the header and footer stay. If the shared layout itself fails, `global-error.tsx` replaces the whole page.

**Built to be read by everyone.** Each page has one main title, headings in order, labelled menus, and text that meets contrast rules. The team and leader lists that change a photo on hover also do so on keyboard focus, and smaller screens get plain lists instead.

**The logo and lettering are drawn in code.** `src/lib/brand.ts` generates them as vectors, and they aren't taken from a font. The same strokes drive the opening animation. Exported files are in `public/brand`.

## Images

Photographs are AI-generated and live in `public/images/`. All of them are 3:2 or 2:3, and `Frame` in `src/components/ui.tsx` shows each one whole at that shape, narrow enough for its height to fit on the screen. In a row, each photo's width follows its shape, so all of them are the same height and the row fills the width. After adding one, restart the dev server or rebuild. After replacing one, also delete `.next/cache/images` and `.next/dev/cache/images`, because Next keeps resized copies under the same address and can show the old photo once more when they expire. If a photograph is missing, `src/components/photo.tsx` draws a wood-grain placeholder.

When a link to the site is shared, the preview shows `src/app/opengraph-image.jpg`.

## Deploy

On Vercel, import the repository and deploy. No settings are needed, and the share image picks up the site's address by itself. On another host, set `metadataBase` in `src/app/layout.tsx` to the site's address, so the share image gets a full link.

## Project layout

```text
public/brand/        logo files
public/images/       photographs
src/app/             pages and server actions
src/components/      interface and animation
src/data/            sample content
src/fonts/           self-hosted fonts
src/lib/             Shopify, WordPress, cart and logo geometry
```

## WordPress setup

The Journal reads standard WordPress posts. Jobs need a custom post type exposed to WPGraphQL as `jobs`, with the job's fields stored as JSON in the post content.

The Shopify and WordPress connections have not yet been tested against live accounts.

## Author

Built by [kai](https://github.com/sk11001100).

## License

Copyright (c) 2026 kai. All rights reserved. The code is public so you can read it, but it may not be copied or reused without permission. See [LICENSE](LICENSE).
