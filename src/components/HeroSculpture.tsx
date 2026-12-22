import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

/** x, y, z in a box of roughly -1..1 (y down, z towards the viewer), then 1 for coral or 0 for white. */
type Dot = [number, number, number, 0 | 1];
type Shape = { dots: Dot[]; tiltX: number; tiltY: number };

const GAP = 0.052;

/** Fills a rectangle with an even grid of dots; `keep` can cut a shape out of it. */
function fill(
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  z: number,
  coral: 0 | 1 = 0,
  keep: (x: number, y: number) => boolean = () => true
): Dot[] {
  const cols = Math.max(1, Math.round((x1 - x0) / GAP));
  const rows = Math.max(1, Math.round((y1 - y0) / GAP));
  const out: Dot[] = [];
  for (let c = 0; c <= cols; c++) {
    for (let r = 0; r <= rows; r++) {
      const x = x0 + ((x1 - x0) * c) / cols;
      const y = y0 + ((y1 - y0) * r) / rows;
      if (keep(x, y)) out.push([x, y, z, coral]);
    }
  }
  return out;
}

/** Outline of a rounded rectangle, repeated through its depth so it reads as a solid edge. */
function frame(w: number, h: number, radius: number, depth: number): Dot[] {
  const out: Dot[] = [];
  const straightX = w - radius;
  const straightY = h - radius;
  const arc = (Math.PI / 2) * radius;
  const add = (x: number, y: number) => {
    for (let z = -depth; z <= depth + 0.001; z += GAP) out.push([x, y, z, 0]);
  };
  for (const s of [-1, 1]) {
    for (let x = -straightX; x <= straightX; x += GAP) add(x, s * h);
    for (let y = -straightY; y <= straightY; y += GAP) add(s * w, y);
    for (const t of [-1, 1]) {
      const n = Math.max(2, Math.round(arc / GAP));
      for (let i = 1; i < n; i++) {
        const a = ((Math.PI / 2) * i) / n;
        add(s * (straightX + radius * Math.cos(a)), t * (straightY + radius * Math.sin(a)));
      }
    }
  }
  return out;
}

const website: Shape = {
  tiltX: -0.12,
  tiltY: -0.5,
  dots: [
    ...frame(1.05, 0.78, 0.12, 0.08),
    ...fill(-1, -0.56, 1, -0.56, 0.08),
    ...fill(-0.92, -0.67, -0.66, -0.67, 0.12, 1),
    ...fill(-0.85, -0.38, 0.0, -0.22, 0.24),
    ...fill(-0.85, -0.08, -0.18, -0.08, 0.16),
    ...fill(-0.85, 0.03, -0.3, 0.03, 0.16),
    ...fill(-0.85, 0.2, -0.42, 0.34, 0.4, 1),
    ...fill(0.2, -0.38, 0.86, 0.34, 0.3),
    ...fill(-0.85, 0.52, -0.38, 0.64, 0.12),
    ...fill(-0.22, 0.52, 0.24, 0.64, 0.12),
    ...fill(0.4, 0.52, 0.86, 0.64, 0.12),
  ],
};

const phone: Shape = {
  tiltX: -0.1,
  tiltY: 0.55,
  dots: [
    ...frame(0.56, 1.08, 0.18, 0.1),
    ...fill(-0.16, -0.94, 0.16, -0.89, 0.12),
    ...fill(-0.42, -0.74, 0.42, -0.26, 0.34, 1),
    ...[-0.12, 0.2].flatMap((y) => [
      ...fill(-0.42, y, -0.06, y + 0.24, 0.2),
      ...fill(0.06, y, 0.42, y + 0.24, 0.2),
    ]),
    ...fill(-0.42, 0.58, 0.42, 0.7, 0.28),
    ...fill(-0.2, 0.93, 0.2, 0.93, 0.12),
  ],
};

/** Four-pointed spark, thick in the middle and sharp at the tips. */
function spark(cx: number, cy: number, size: number, coral: 0 | 1): Dot[] {
  const body = (x: number, y: number) =>
    Math.pow(Math.abs(x - cx) / size, 0.6) + Math.pow(Math.abs(y - cy) / size, 0.6);
  const flat = fill(cx - size, cy - size, cx + size, cy + size, 0, coral, (x, y) => body(x, y) <= 1.02);
  return flat.flatMap(([x, y, , c]): Dot[] => {
    const z = 0.55 * size * Math.max(0, 1 - body(x, y));
    return [
      [x, y, z + 0.03, c],
      [x, y, -z - 0.03, c],
    ];
  });
}

const agent: Shape = {
  tiltX: -0.1,
  tiltY: -0.6,
  dots: [...spark(-0.14, 0.12, 1.02, 0), ...spark(0.72, -0.72, 0.42, 1), ...spark(0.78, 0.8, 0.26, 1)],
};

const platform: Shape = {
  tiltX: 0.52,
  tiltY: 0.72,
  dots: [
    ...[-0.62, 0, 0.62].flatMap((y, i) =>
      fill(-0.74, -0.74, 0.74, 0.74, 0, i === 0 ? 1 : 0).map(([x, z, , c]): Dot => [x, y, z, c])
    ),
    ...[-0.74, 0.74].flatMap((x) =>
      [-0.74, 0.74].flatMap((z) => fill(x, -0.6, x, 0.6, z))
    ),
  ],
};

/** Same order as the rotating words in the headline. */
const shapes = [website, phone, agent, platform];
const COUNT = Math.max(...shapes.map((s) => s.dots.length));

/** Every shape gets the same number of dots, in a stable shuffled order so they cross paths. */
const targets = shapes.map(({ dots }, s) => {
  const order = Array.from({ length: COUNT }, (_, i) => i);
  let seed = 7 + s * 101;
  for (let i = COUNT - 1; i > 0; i--) {
    seed = (seed * 16807) % 2147483647;
    const j = seed % (i + 1);
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order.map((i) => dots[i % dots.length]);
});

const VERTEX = `
attribute vec4 dot; // x and y in pixels, diameter in pixels, opacity
attribute float coral;
uniform vec2 size;
uniform float ratio;
varying vec2 look;
void main() {
  gl_Position = vec4(dot.x / size.x * 2.0 - 1.0, 1.0 - dot.y / size.y * 2.0, 0.0, 1.0);
  gl_PointSize = dot.z * ratio;
  look = vec2(dot.w, coral);
}`;
const FRAGMENT = `
precision mediump float;
uniform vec3 accent;
varying vec2 look;
void main() {
  float edge = 1.0 - smoothstep(0.4, 0.5, distance(gl_PointCoord, vec2(0.5)));
  float a = edge * look.x;
  gl_FragColor = vec4(mix(vec3(1.0), accent, look.y) * a, a);
}`;
const STRIDE = 5;

/** One draw call for every dot. Returns null where WebGL is unavailable. */
function createRenderer(canvas: HTMLCanvasElement, accent: number[]) {
  const gl = canvas.getContext("webgl", { antialias: false, premultipliedAlpha: true });
  const program = gl?.createProgram();
  if (!gl || !program) return null;
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  const bytes = Float32Array.BYTES_PER_ELEMENT;
  const dot = gl.getAttribLocation(program, "dot");
  const coral = gl.getAttribLocation(program, "coral");
  gl.enableVertexAttribArray(dot);
  gl.enableVertexAttribArray(coral);
  gl.vertexAttribPointer(dot, 4, gl.FLOAT, false, STRIDE * bytes, 0);
  gl.vertexAttribPointer(coral, 1, gl.FLOAT, false, STRIDE * bytes, 4 * bytes);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.uniform3fv(gl.getUniformLocation(program, "accent"), accent);

  return {
    resize(width: number, height: number, ratio: number) {
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(gl.getUniformLocation(program, "size"), width, height);
      gl.uniform1f(gl.getUniformLocation(program, "ratio"), ratio);
    },
    render(data: Float32Array) {
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW);
      gl.drawArrays(gl.POINTS, 0, data.length / STRIDE);
    },
  };
}

const MORPH_MS = 1500;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export function HeroSculpture({ index, className }: { index: number; className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const morphTo = useRef<(i: number) => void>();
  const reduced = useReducedMotion();

  useEffect(() => {
    morphTo.current?.(index);
  }, [index]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    // --coral in index.css, as red, green and blue
    const renderer = createRenderer(canvas, [1, 0.42, 0.26]);
    if (!renderer) return;

    const data = new Float32Array(COUNT * STRIDE);
    const alphas = [0.4, 0.62, 0.85, 1];
    let width = 0;
    let height = 0;
    let frameId = 0;
    let visible = true;
    let shape = 0;
    let started = performance.now();

    // Dots begin as a loose cloud and gather into the first shape
    const from = Array.from({ length: COUNT }, (_, i): number[] => {
      const a = i * 2.39996;
      const y = 1 - (2 * i) / COUNT;
      const r = Math.sqrt(1 - y * y) * 2.2;
      return [Math.cos(a) * r, y * 2.2, Math.sin(a) * r, 0];
    });
    const now = from.map((p) => [...p]);
    const tilt = { x: website.tiltX, y: website.tiltY };
    const pointer = { x: -9999, y: -9999, nx: 0, ny: 0 };
    const look = { x: 0, y: 0 };

    const draw = (time: number) => {
      const elapsed = reduced ? Infinity : time - started;
      const goal = targets[shape];
      const spec = shapes[shape];
      const follow = reduced ? 1 : 0.045;
      tilt.x += (spec.tiltX - tilt.x) * follow;
      tilt.y += (spec.tiltY - tilt.y) * follow;
      look.x += (pointer.nx - look.x) * 0.06;
      look.y += (pointer.ny - look.y) * 0.06;

      const sway = reduced ? 0 : Math.sin(time / 2400) * 0.2;
      const ry = tilt.y + sway + look.x * 0.5;
      const rx = tilt.x + (reduced ? 0 : Math.sin(time / 3100) * 0.05) - look.y * 0.3;
      const [sy, cy, sx, cx] = [Math.sin(ry), Math.cos(ry), Math.sin(rx), Math.cos(rx)];
      const scale = Math.min(width / 2.55, height / 2.6);
      const reach = scale * 0.34;

      for (let i = 0; i < COUNT; i++) {
        const p = now[i];
        const g = goal[i];
        const delay = (i / COUNT) * 0.35;
        const t = ease(Math.min(1, Math.max(0, elapsed / MORPH_MS - delay) / 0.65));
        // Dots bulge outwards mid-flight instead of cutting straight across
        const swell = 1 + Math.sin(t * Math.PI) * 0.35;
        for (let k = 0; k < 3; k++) p[k] = (from[i][k] + (g[k] - from[i][k]) * t) * swell;
        p[3] = t > 0.5 ? g[3] : from[i][3];

        const x1 = p[0] * cy + p[2] * sy;
        const z1 = p[2] * cy - p[0] * sy;
        const y1 = p[1] * cx - z1 * sx;
        const z2 = p[1] * sx + z1 * cx;
        const depth = 4.6 / (4.6 - z2);
        let X = width / 2 + x1 * scale * depth;
        let Y = height / 2 + y1 * scale * depth;

        const dx = X - pointer.x;
        const dy = Y - pointer.y;
        const dist = Math.hypot(dx, dy);
        if (dist < reach && dist > 0.01) {
          const push = Math.pow(1 - dist / reach, 2) * reach * 0.6;
          X += (dx / dist) * push;
          Y += (dy / dist) * push;
        }

        const radius = GAP * scale * 0.37 * depth;
        const shade = Math.min(3, Math.max(0, Math.floor((z2 + 0.9) * 2.2)));
        data.set([X, Y, radius * 2.1, alphas[shade], p[3]], i * STRIDE);
      }
      renderer.render(data);
    };

    const loop = (time: number) => {
      draw(time);
      frameId = requestAnimationFrame(loop);
    };
    const play = () => {
      cancelAnimationFrame(frameId);
      if (reduced) draw(0);
      else if (visible) frameId = requestAnimationFrame(loop);
    };

    morphTo.current = (i) => {
      if (i === shape) return;
      now.forEach((p, n) => (from[n] = [...p]));
      shape = i;
      started = performance.now();
      if (reduced) draw(0);
    };

    const resize = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      renderer.resize(width, height, ratio);
      play();
    });
    resize.observe(canvas);

    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      play();
    });
    seen.observe(canvas);

    const onMove = (e: PointerEvent) => {
      if (reduced || e.pointerType !== "mouse") return;
      const box = canvas.getBoundingClientRect();
      pointer.x = e.clientX - box.left;
      pointer.y = e.clientY - box.top;
      pointer.nx = e.clientX / window.innerWidth - 0.5;
      pointer.ny = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      cancelAnimationFrame(frameId);
      resize.disconnect();
      seen.disconnect();
      window.removeEventListener("pointermove", onMove);
      morphTo.current = undefined;
    };
  }, [reduced]);

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />;
}
