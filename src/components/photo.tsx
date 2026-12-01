import Image from "next/image";
import type { Tone } from "@/data/furniture";
import imageManifest from "@/data/image-manifest.json";

const EXTENSIONS = ["png", "jpg", "webp"];
const IMAGES = new Set<string>(imageManifest);

function findImage(image: string) {
  for (const extension of EXTENSIONS) {
    if (IMAGES.has(`${image}.${extension}`)) return `/images/${image}.${extension}`;
  }
  return null;
}

const toneColors: Record<Tone, [string, string, string]> = {
  walnut: ["#3a2a21", "#54402f", "#e9e8e1"],
  smoked: ["#26221c", "#3f382e", "#e9e8e1"],
  oak: ["#b09069", "#8f7250", "#15140f"],
  ash: ["#d5c8ad", "#b9a988", "#15140f"],
  bog: ["#151310", "#2c2822", "#e9e8e1"],
  elm: ["#6a4c36", "#826148", "#e9e8e1"],
};

function hash(text: string) {
  let value = 2166136261;
  for (const character of text) value = Math.imul(value ^ character.charCodeAt(0), 16777619);
  return Math.abs(value);
}

/** Stand-in used until the real photograph is saved: wood grain flowing around a knot, unique to each image. */
function GrainArt({ seed, tone, label }: { seed: string; tone: Tone; label: string }) {
  const [base, line, text] = toneColors[tone];
  const value = hash(seed);
  const knotX = 120 + (value % 160);
  const knotY = 60 + ((value >> 8) % 180);
  const paths: string[] = [];
  for (let row = 0; row < 26; row += 1) {
    const y = (row / 25) * 320 - 10;
    const away = y - knotY;
    const points: string[] = [];
    for (let x = -10; x <= 420; x += 6) {
      const dx = (x - knotX) / 2.2;
      const bend = (Math.sign(away || 1) * 1500) / (dx * dx + away * away + 620);
      const drift = Math.sin(x * 0.012 + row * 0.5 + value) * 2.5;
      points.push(`${points.length ? "L" : "M"}${x},${(y + bend * 3 + drift).toFixed(1)}`);
    }
    paths.push(points.join(""));
  }
  return (
    <div className="absolute inset-0" style={{ background: base }}>
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full" aria-hidden="true">
        <path d={paths.join("")} fill="none" stroke={line} strokeWidth="0.9" />
      </svg>
      <span className="absolute bottom-3 left-3 text-xs font-medium opacity-70" style={{ color: text }}>
        {label}
      </span>
    </div>
  );
}

export function Photo({
  image,
  alt,
  tone = "smoked",
  sizes = "(min-width: 768px) 50vw, 100vw",
  priority = false,
}: {
  image: string;
  alt: string;
  tone?: Tone;
  sizes?: string;
  priority?: boolean;
}) {
  const src = findImage(image);
  const art = src ? (
    <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
  ) : (
    <GrainArt seed={image} tone={tone} label={alt} />
  );
  return <div className="absolute inset-0">{art}</div>;
}
