"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { crestStrokes, crestViewBox } from "@/lib/brand";

export const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Long, weighted scrolling, and a fresh start at the top of each new page. */
export function SmoothScroll() {
  const pathname = usePathname();
  const lenis = useRef<Lenis | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const instance = new Lenis({ lerp: 0.09 });
    lenis.current = instance;
    let frame = requestAnimationFrame(function loop(time) {
      instance.raf(time);
      frame = requestAnimationFrame(loop);
    });
    return () => {
      cancelAnimationFrame(frame);
      instance.destroy();
      lenis.current = null;
    };
  }, []);

  useEffect(() => {
    lenis.current?.scrollTo(0, { immediate: true, force: true });
  }, [pathname]);

  return null;
}

/** Marks [data-reveal] elements as they enter the window, including ones added later by filters. */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            seen.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );
    const scan = () => document.querySelectorAll("[data-reveal]:not(.is-in)").forEach((element) => seen.observe(element));
    scan();
    const changes = new MutationObserver(scan);
    changes.observe(document.body, { childList: true, subtree: true });
    return () => {
      seen.disconnect();
      changes.disconnect();
    };
  }, [pathname]);

  return null;
}

/** The first visit in a session opens with the Crest drawing itself. Later pages skip this. */
export function Intro() {
  useEffect(() => {
    sessionStorage.setItem("marenholt-intro", "seen");
    const finished = setTimeout(() => document.documentElement.classList.add("intro-skip"), 3000);
    return () => clearTimeout(finished);
  }, []);

  return (
    <div className="intro" aria-hidden="true">
      <svg viewBox={crestViewBox} className="intro-mark">
        <defs>
          {crestStrokes.map((stroke, index) => (
            <mask id={`draw-${index}`} key={stroke.centre} maskUnits="userSpaceOnUse" x="-30" y="-30" width="290" height="240">
              <path
                data-draw
                d={stroke.centre}
                pathLength={1}
                fill="none"
                stroke="#fff"
                strokeWidth={stroke.width + 10}
                style={{ "--draw-delay": `${[0.05, 0.3, 0.2, 0.45][index]}s` } as React.CSSProperties}
              />
            </mask>
          ))}
        </defs>
        {crestStrokes.map((stroke, index) => (
          <polygon key={stroke.centre} points={stroke.points} fill="currentColor" mask={`url(#draw-${index})`} />
        ))}
      </svg>
    </div>
  );
}

/**
 * Horizontal lines like water or wood grain, which swell around the pointer and settle slowly.
 * Drawn on a canvas so hundreds of points stay smooth, and paused when off screen.
 */
export function WaveField({
  color = "rgba(233,232,225,0.32)",
  lines = 26,
  className,
}: {
  color?: string;
  lines?: number;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    const still = prefersReducedMotion();
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;
    const target = { x: -9999, y: -9999, strength: 0 };
    const pointer = { x: -9999, y: -9999, strength: 0 };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const draw = (time: number) => {
      pointer.x += (target.x - pointer.x) * 0.06;
      pointer.y += (target.y - pointer.y) * 0.06;
      pointer.strength += (target.strength - pointer.strength) * 0.04;
      context.clearRect(0, 0, width, height);
      context.strokeStyle = color;
      context.lineWidth = 1;
      const seconds = time / 1000;
      for (let line = 0; line < lines; line += 1) {
        const base = ((line + 0.5) / lines) * height;
        context.beginPath();
        for (let x = -10; x <= width + 10; x += 14) {
          const swell = Math.sin(x * 0.0035 + line * 0.34 + seconds * 0.22) * 7 + Math.sin(x * 0.009 - line * 0.2 - seconds * 0.15) * 3;
          const dx = x - pointer.x;
          const dy = base - pointer.y;
          const distance = dx * dx + dy * dy;
          const push = Math.exp(-distance / 26000) * 46 * pointer.strength * Math.sign(dy || 1);
          const y = base + swell + push;
          if (x === -10) context.moveTo(x, y);
          else context.lineTo(x, y);
        }
        context.stroke();
      }
    };

    const loop = (time: number) => {
      draw(time);
      frame = visible ? requestAnimationFrame(loop) : 0;
    };

    const onMove = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      target.x = event.clientX - box.left;
      target.y = event.clientY - box.top;
      target.strength = target.y > -80 && target.y < box.height + 80 ? 1 : 0;
    };

    resize();
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame && !still) frame = requestAnimationFrame(loop);
    });
    observer.observe(canvas);
    const sizes = new ResizeObserver(() => {
      resize();
      if (still) draw(0);
    });
    sizes.observe(canvas);
    if (still) draw(0);
    else window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      sizes.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, [color, lines]);

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />;
}

/** Fades the whole page to the wood of whatever is in the middle of the window. */
export function WoodTint() {
  useEffect(() => {
    const root = document.documentElement;
    // Checked on a timer because the sideways worlds keep gliding after the scrolling stops.
    const check = () => {
      const x = window.innerWidth / 2;
      const y = window.innerHeight / 2;
      let wood: string | undefined;
      document.querySelectorAll<HTMLElement>("[data-wood]").forEach((element) => {
        const box = element.getBoundingClientRect();
        if (box.left <= x && box.right >= x && box.top <= y && box.bottom >= y) wood = element.dataset.wood;
      });
      if (root.dataset.surface !== wood) {
        if (wood) root.dataset.surface = wood;
        else delete root.dataset.surface;
      }
    };
    check();
    const timer = setInterval(check, 120);
    return () => {
      clearInterval(timer);
      delete root.dataset.surface;
    };
  }, []);

  return null;
}

const EDGE_WIDTH = 1440;
const EDGE_HEIGHT = 240;
const CALM_WAVE = 15;

// From back to front. The see-through layers always show a colour between the two sections: about a third, then two thirds of the way across.
const edgeLayers = [
  { line: 70, swell: 1.25, shift: 2.1, pace: 0.72, opacity: 0.33 },
  { line: 120, swell: 1, shift: 4.4, pace: 1.15, opacity: 0.49 },
  { line: 170, swell: 0.85, shift: 0, pace: 1, opacity: 1 },
];

function edgePath({ line, swell, shift, pace }: (typeof edgeLayers)[number], height: number, time: number, above: boolean) {
  const middle = above ? EDGE_HEIGHT - line : line;
  const phase = time * pace + shift;
  const end = above ? 0 : EDGE_HEIGHT;
  let d = `M0,${end}`;
  for (let x = 0; x <= EDGE_WIDTH; x += 40) {
    const y = middle + (Math.sin((x / EDGE_WIDTH) * Math.PI * 3 + phase) + Math.sin((x / EDGE_WIDTH) * Math.PI * 7 - phase * 1.4) * 0.32) * height * swell;
    d += `L${x},${y.toFixed(1)}`;
  }
  return `${d}L${EDGE_WIDTH},${end}Z`;
}

/** A section's edge as overlapping waves: calm when the page is still, and taller the faster it scrolls. */
export function WaveEdge({ color = "var(--surface)", above = false, small = false, className = "" }: { color?: string; above?: boolean; small?: boolean; className?: string }) {
  const svg = useRef<SVGSVGElement>(null);
  const paths = useRef<(SVGPathElement | null)[]>([]);

  useEffect(() => {
    if (prefersReducedMotion() || !svg.current) return;
    let frame = 0;
    let lastScroll = window.scrollY;
    let height = CALM_WAVE;
    const loop = (time: number) => {
      const speed = Math.abs(window.scrollY - lastScroll);
      lastScroll = window.scrollY;
      const target = CALM_WAVE + Math.min(speed * 0.9, 34);
      height += (target - height) * (target > height ? 0.14 : 0.035);
      edgeLayers.forEach((layer, index) => paths.current[index]?.setAttribute("d", edgePath(layer, height, time / 1900, above)));
      frame = requestAnimationFrame(loop);
    };
    const nearby = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      frame = 0;
      if (entry.isIntersecting) {
        lastScroll = window.scrollY;
        frame = requestAnimationFrame(loop);
      }
    });
    nearby.observe(svg.current);
    return () => {
      cancelAnimationFrame(frame);
      nearby.disconnect();
    };
  }, [above]);

  return (
    <svg ref={svg} viewBox={`0 0 ${EDGE_WIDTH} ${EDGE_HEIGHT}`} preserveAspectRatio="none" aria-hidden="true" className={`pointer-events-none absolute inset-x-0 w-full overflow-visible ${small ? "h-24 md:h-40" : "h-32 md:h-52"} ${className}`}>
      {edgeLayers.map((layer, index) => (
        <path
          key={layer.line}
          ref={(element) => {
            paths.current[index] = element;
          }}
          d={edgePath(layer, CALM_WAVE, 0, above)}
          style={{ fill: color, fillOpacity: layer.opacity }}
        />
      ))}
    </svg>
  );
}
