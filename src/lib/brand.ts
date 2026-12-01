type Point = readonly [number, number];

const round = (n: number) => Number(n.toFixed(2));

/** Outline of a stroke along a cubic curve that swells in the middle and tapers to a point at both ends. */
function ribbon(p0: Point, p1: Point, p2: Point, p3: Point, width: number, steps = 64) {
  const left: string[] = [];
  const right: string[] = [];
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps;
    const u = 1 - t;
    const x = u ** 3 * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t ** 3 * p3[0];
    const y = u ** 3 * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t ** 3 * p3[1];
    const dx = 3 * u * u * (p1[0] - p0[0]) + 6 * u * t * (p2[0] - p1[0]) + 3 * t * t * (p3[0] - p2[0]);
    const dy = 3 * u * u * (p1[1] - p0[1]) + 6 * u * t * (p2[1] - p1[1]) + 3 * t * t * (p3[1] - p2[1]);
    const length = Math.hypot(dx, dy) || 1;
    const half = (width * Math.sin(Math.PI * t) ** 0.8) / 2;
    left.push(`${round(x - (dy / length) * half)},${round(y + (dx / length) * half)}`);
    right.unshift(`${round(x + (dy / length) * half)},${round(y - (dx / length) * half)}`);
  }
  return `${left.join(" ")} ${right.join(" ")}`;
}

const strokes: { curve: [Point, Point, Point, Point]; width: number }[] = [
  { curve: [[4, 176], [6, 60], [58, -18], [126, 92]], width: 27 },
  { curve: [[44, 176], [44, 98], [76, 54], [112, 106]], width: 15 },
  { curve: [[104, 176], [106, 60], [158, -18], [226, 92]], width: 27 },
  { curve: [[144, 176], [144, 98], [176, 54], [212, 106]], width: 15 },
];

export const crestViewBox = "0 0 230 180";

/** The two waves of the Crest, each with its filled outline and the centre line it is drawn along. */
export const crestStrokes = strokes.map(({ curve: [a, b, c, d], width }) => ({
  points: ribbon(a, b, c, d, width),
  centre: `M${a} C${b} ${c} ${d}`,
  width,
}));

const stem = 12;
const hair = 2.6;
const rect = (x: number, y: number, w: number, h: number) => `M${x},${y}h${w}v${h}h${-w}Z`;
const shape = (...points: Point[]) => `M${points.map(([x, y]) => `${x},${y}`).join("L")}Z`;

const glyphs: Record<string, { width: number; parts: string[]; line?: string }> = {
  M: { width: 112, parts: [rect(0, 0, hair, 100), shape([0, 0], [15, 0], [60, 100], [47, 100]), shape([52.2, 100], [54.8, 100], [101.3, 0], [98.7, 0]), rect(100, 0, stem, 100)] },
  A: { width: 94, parts: [shape([0, 100], [3, 100], [46.5, 0], [43.5, 0]), shape([40, 0], [53, 0], [94, 100], [79, 100])], line: "M17,68C26,63 33,63 41,67S56,71 65,66" },
  R: { width: 80, parts: [rect(0, 0, stem, 100), "M12,0H44C73,0 73,55 44,55H12V52.4H40C57,52.4 57,2.6 40,2.6H12Z", shape([32, 55], [46, 55], [80, 100], [65, 100])] },
  E: { width: 62, parts: [rect(0, 0, stem, 100), rect(12, 0, 50, hair), rect(12, 48.7, 40, hair), rect(12, 97.4, 50, hair)] },
  N: { width: 90, parts: [rect(0, 0, hair, 100), shape([0, 0], [15, 0], [90, 100], [75, 100]), rect(87.4, 0, hair, 100)] },
  H: { width: 88, parts: [rect(0, 0, stem, 100), rect(76, 0, stem, 100), rect(12, 48.7, 64, hair)] },
  O: { width: 106, parts: ["M0,50A53,51 0 1 1 106,50A53,51 0 1 1 0,50ZM13,50A40,48.4 0 1 0 93,50A40,48.4 0 1 0 13,50Z"] },
  L: { width: 60, parts: [rect(0, 0, stem, 100), rect(12, 97.4, 48, hair)] },
  T: { width: 80, parts: [rect(0, 0, 80, hair), rect(34, 0, stem, 100)] },
};
const kerning: Record<string, number> = { MA: 12, AR: 18, RE: 26, EN: 28, NH: 28, HO: 24, OL: 24, LT: 4 };

let cursor = 0;
/** The custom MARENHOLT lettering, laid out with its hand-set spacing. */
export const wordmarkLetters = [..."MARENHOLT"].map((letter, index, all) => {
  const glyph = glyphs[letter];
  const x = cursor;
  cursor += glyph.width + (kerning[letter + (all[index + 1] ?? "")] ?? 0);
  return { letter, x, parts: glyph.parts, line: glyph.line };
});
export const wordmarkWidth = cursor;
export const wordmarkHairline = hair;
