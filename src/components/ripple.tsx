"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "./motion";

const MAX_DROPS = 10;
const DROP_LIFE = 2600;
const MOVE_GAP = 70;

const vertexShader = `
attribute vec2 corner;
varying vec2 uv;
void main() {
  uv = corner * 0.5 + 0.5;
  gl_Position = vec4(corner, 0.0, 1.0);
}`;

// Each drop is a ring moving outward: x, y, age in seconds, strength. The picture bends along the ring and catches light on its crest.
const fragmentShader = `
precision highp float;
varying vec2 uv;
uniform sampler2D picture;
uniform vec2 size;
uniform vec4 drops[${MAX_DROPS}];
void main() {
  float unit = min(size.x, size.y);
  vec2 point = vec2(uv.x, 1.0 - uv.y) * size;
  vec2 bend = vec2(0.0);
  float crest = 0.0;
  for (int i = 0; i < ${MAX_DROPS}; i++) {
    vec4 drop = drops[i];
    if (drop.w <= 0.0) continue;
    vec2 away = point - drop.xy;
    float distance = length(away) + 0.001;
    float band = (distance - drop.z * unit * 0.62) / unit;
    float wave = sin(band * 46.0) * exp(-band * band * 55.0) * exp(-drop.z * 1.7) * drop.w;
    bend += away / distance * wave;
    crest += wave;
  }
  vec2 shift = bend * unit * 0.028 / size;
  vec3 color = texture2D(picture, uv + vec2(shift.x, -shift.y)).rgb;
  gl_FragColor = vec4(color + max(crest, 0.0) * 0.1 - max(-crest, 0.0) * 0.07, 1.0);
}`;

type Drop = { x: number; y: number; born: number; strength: number };

/** Copies the photograph, or the placeholder grain, into a canvas at the size it appears on screen. */
async function readPicture(host: HTMLElement, ratio: number) {
  const width = Math.round(host.offsetWidth * ratio);
  const height = Math.round(host.offsetHeight * ratio);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context || !width || !height) return null;

  const photo = host.querySelector("img");
  if (photo) {
    if (!photo.complete || !photo.naturalWidth) return null;
    const scale = Math.max(width / photo.naturalWidth, height / photo.naturalHeight);
    const drawnWidth = photo.naturalWidth * scale;
    const drawnHeight = photo.naturalHeight * scale;
    context.drawImage(photo, (width - drawnWidth) / 2, (height - drawnHeight) / 2, drawnWidth, drawnHeight);
    return canvas;
  }

  const grain = host.querySelector("svg");
  if (!grain?.parentElement) return null;
  context.fillStyle = getComputedStyle(grain.parentElement).backgroundColor;
  context.fillRect(0, 0, width, height);
  const copy = grain.cloneNode(true) as SVGSVGElement;
  copy.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  copy.setAttribute("width", String(width));
  copy.setAttribute("height", String(height));
  const image = new Image();
  image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(copy))}`;
  await image.decode();
  context.drawImage(image, 0, 0, width, height);
  return canvas;
}

/** Sets up one WebGL canvas over the picture. Returns null where WebGL isn't available, and the plain picture stays. */
function createScene(host: HTMLElement, picture: HTMLCanvasElement) {
  const canvas = document.createElement("canvas");
  canvas.width = picture.width;
  canvas.height = picture.height;
  canvas.className = "pointer-events-none absolute inset-0 size-full";
  canvas.setAttribute("aria-hidden", "true");
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false });
  if (!gl) return null;

  const compile = (type: number, source: string) => {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
  };
  const vertex = compile(gl.VERTEX_SHADER, vertexShader);
  const fragment = compile(gl.FRAGMENT_SHADER, fragmentShader);
  const program = gl.createProgram();
  if (!vertex || !fragment || !program) return null;
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, "corner");
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);

  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, picture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);

  const size = gl.getUniformLocation(program, "size");
  const drops = gl.getUniformLocation(program, "drops");
  const values = new Float32Array(MAX_DROPS * 4);

  host.append(canvas);
  return {
    draw(active: Drop[], now: number) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(size, host.offsetWidth, host.offsetHeight);
      values.fill(0);
      active.slice(-MAX_DROPS).forEach((drop, index) => values.set([drop.x, drop.y, (now - drop.born) / 1000, drop.strength], index * 4));
      gl.uniform4fv(drops, values);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    close() {
      canvas.remove();
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}

/**
 * Sends a water ripple across a picture when the pointer moves over it or taps it.
 * The WebGL canvas only exists while a ripple is alive, so a page can hold many of these without using up the browser's limit.
 */
export function Ripple({ children, auto = false, pulse = 0 }: { children: React.ReactNode; auto?: boolean; pulse?: number }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const dropAtCentre = useRef(() => {});

  useEffect(() => {
    const host = hostRef.current;
    if (!host || prefersReducedMotion()) return;
    const ratio = Math.min(window.devicePixelRatio, 1.5);
    let active: Drop[] = [];
    let scene: ReturnType<typeof createScene> = null;
    let picture: HTMLCanvasElement | null = null;
    let opening = false;
    let frame = 0;
    let closed = false;
    let last = { x: -9999, y: -9999 };
    let autoTimer = 0;

    const loop = (now: number) => {
      active = active.filter((drop) => now - drop.born < DROP_LIFE);
      if (!active.length) {
        scene?.close();
        scene = null;
        frame = 0;
        return;
      }
      scene?.draw(active, now);
      frame = requestAnimationFrame(loop);
    };

    const open = async () => {
      if (scene || opening) return;
      opening = true;
      const stale = !picture || picture.width !== Math.round(host.offsetWidth * ratio) || picture.height !== Math.round(host.offsetHeight * ratio);
      if (stale) picture = await readPicture(host, ratio).catch(() => null);
      opening = false;
      if (closed || !picture || !active.length) return;
      scene = createScene(host, picture);
      if (scene && !frame) frame = requestAnimationFrame(loop);
    };

    const addDrop = (x: number, y: number, strength: number) => {
      active.push({ x, y, born: performance.now(), strength });
      last = { x, y };
      void open();
    };

    // The photo may be scaled by a hover or a reveal, so positions are measured against its real size.
    const position = (event: PointerEvent) => {
      const box = host.getBoundingClientRect();
      return { x: ((event.clientX - box.left) / box.width) * host.offsetWidth, y: ((event.clientY - box.top) / box.height) * host.offsetHeight };
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const { x, y } = position(event);
      if (Math.hypot(x - last.x, y - last.y) >= MOVE_GAP) addDrop(x, y, 0.6);
    };
    const onDown = (event: PointerEvent) => {
      const { x, y } = position(event);
      addDrop(x, y, 1.1);
    };

    dropAtCentre.current = () => addDrop(host.offsetWidth * 0.5, host.offsetHeight * 0.5, 1);
    host.addEventListener("pointermove", onMove, { passive: true });
    host.addEventListener("pointerdown", onDown, { passive: true });

    // Visitors without a mouse still see the effect once when the picture arrives.
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        seen.disconnect();
        const wait = document.documentElement.classList.contains("intro-skip") ? 700 : 2700;
        autoTimer = window.setTimeout(() => addDrop(host.offsetWidth * 0.5, host.offsetHeight * 0.55, 1), wait);
      },
      { threshold: 0.5 },
    );
    if (auto) seen.observe(host);

    return () => {
      closed = true;
      dropAtCentre.current = () => {};
      cancelAnimationFrame(frame);
      clearTimeout(autoTimer);
      seen.disconnect();
      scene?.close();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerdown", onDown);
    };
  }, [auto]);

  // Changing pulse to a new number other than 0 sends one ripple across the picture.
  useEffect(() => {
    if (pulse) dropAtCentre.current();
  }, [pulse]);

  return (
    <div ref={hostRef} className="absolute inset-0">
      {children}
    </div>
  );
}
