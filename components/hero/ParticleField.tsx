'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';

const AMBIENT = 700;
const MAX_TEXT_POINTS = 9000;

const vertex = /* glsl */ `
  attribute float aSize;
  attribute vec3 aColor;
  varying vec3 vColor;
  uniform float uDpr;
  void main() {
    vColor = aColor;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize * uDpr;
  }
`;
const fragment = /* glsl */ `
  varying vec3 vColor;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    if (dot(c, c) > 0.25) discard;
    gl_FragColor = vec4(vColor, 1.0);
  }
`;

/** Samples the pixels of `text` and returns centred coordinates in CSS px. */
function sampleText(text: string, width: number, height: number): Float32Array {
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.floor(width));
  canvas.height = Math.max(1, Math.floor(height));
  const ctx = canvas.getContext('2d');
  if (!ctx) return new Float32Array();

  const family = getComputedStyle(document.body).fontFamily;
  // Keep the name in the upper part of the hero, clear of the caption row.
  let size = height * (width < 768 ? 0.4 : 0.48);
  ctx.font = `500 ${size}px ${family}`;
  const measured = ctx.measureText(text).width;
  const maxW = width * (width < 768 ? 0.9 : 0.86);
  if (measured > maxW) size *= maxW / measured;
  ctx.font = `500 ${size}px ${family}`;
  (ctx as CanvasRenderingContext2D & { letterSpacing?: string }).letterSpacing = `${-size * 0.05}px`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#000';
  ctx.fillText(text, width / 2, height * (width < 768 ? 0.36 : 0.4));

  const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
  const pts: number[] = [];
  const step = Math.max(2, Math.round(size / 90));
  for (let y = 0; y < canvas.height; y += step) {
    for (let x = 0; x < canvas.width; x += step) {
      if (data[(y * canvas.width + x) * 4 + 3] > 128) pts.push(x - width / 2, height / 2 - y);
    }
  }
  // Thin out evenly if there are too many points.
  const total = pts.length / 2;
  if (total <= MAX_TEXT_POINTS) return new Float32Array(pts);
  const out = new Float32Array(MAX_TEXT_POINTS * 2);
  for (let i = 0; i < MAX_TEXT_POINTS; i++) {
    const j = Math.floor((i * total) / MAX_TEXT_POINTS);
    out[i * 2] = pts[j * 2];
    out[i * 2 + 1] = pts[j * 2 + 1];
  }
  return out;
}

function Particles({ text }: { text: string }) {
  const { size, gl } = useThree();
  const pointer = useRef({ x: 99999, y: 99999, active: false });
  const geom = useRef<THREE.BufferGeometry>(null);

  const state = useMemo(() => {
    const targets = sampleText(text, size.width, size.height);
    const nText = targets.length / 2;
    const n = nText + AMBIENT;
    const pos = new Float32Array(n * 3);
    const vel = new Float32Array(n * 2);
    const home = new Float32Array(n * 2);
    const sizes = new Float32Array(n);
    const colors = new Float32Array(n * 3);
    const phase = new Float32Array(n);
    const ink = new THREE.Color('#0F0F0E');
    const accent = new THREE.Color('#E2401C');
    const muted = new THREE.Color('#A8A399');

    for (let i = 0; i < n; i++) {
      const isText = i < nText;
      const hx = isText ? targets[i * 2] : (Math.random() - 0.5) * size.width * 1.1;
      const hy = isText ? targets[i * 2 + 1] : (Math.random() - 0.5) * size.height * 1.1;
      home[i * 2] = hx;
      home[i * 2 + 1] = hy;
      // Start scattered so the name assembles on load.
      const a = Math.random() * Math.PI * 2;
      const r = Math.max(size.width, size.height) * (0.4 + Math.random() * 0.6);
      pos[i * 3] = isText ? Math.cos(a) * r : hx;
      pos[i * 3 + 1] = isText ? Math.sin(a) * r : hy;
      pos[i * 3 + 2] = 0;
      const accentChance = isText ? 0.06 : 0.12;
      const c = Math.random() < accentChance ? accent : isText ? ink : muted;
      colors.set([c.r, c.g, c.b], i * 3);
      sizes[i] = isText ? 1.8 + Math.random() * 1.4 : 1.2 + Math.random() * 2.2;
      phase[i] = Math.random() * Math.PI * 2;
    }
    return { n, nText, pos, vel, home, sizes, colors, phase };
  }, [text, size.width, size.height]);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: vertex,
        fragmentShader: fragment,
        transparent: true,
        depthWrite: false,
        uniforms: { uDpr: { value: gl.getPixelRatio() } },
      }),
    [gl],
  );

  useEffect(() => {
    const el = gl.domElement;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      pointer.current = {
        x: e.clientX - r.left - r.width / 2,
        y: r.height / 2 - (e.clientY - r.top),
        active: true,
      };
    };
    const leave = () => (pointer.current.active = false);
    window.addEventListener('pointermove', move);
    document.addEventListener('pointerleave', leave);
    return () => {
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', leave);
    };
  }, [gl]);

  useFrame(({ clock }, delta) => {
    const g = geom.current;
    if (!g) return;
    const { n, nText, pos, vel, home, phase } = state;
    const t = clock.elapsedTime;
    const dt = Math.min(delta, 1 / 30) * 60;
    // Scrolling away scatters the name.
    const scatter = Math.min(1, window.scrollY / (size.height * 0.8));
    const { x: mx, y: my, active } = pointer.current;
    const radius = Math.max(90, size.width * 0.09);
    const r2 = radius * radius;

    for (let i = 0; i < n; i++) {
      const ix = i * 3;
      const iv = i * 2;
      const isText = i < nText;
      let tx = home[iv];
      let ty = home[iv + 1];
      const p = phase[i];
      if (isText) {
        tx += Math.sin(t * 0.8 + p) * 1.2 + Math.cos(p) * scatter * size.width * 0.5;
        ty += Math.cos(t * 0.7 + p) * 1.2 + Math.sin(p * 1.3) * scatter * size.height * 0.6;
      } else {
        tx += Math.sin(t * 0.15 + p) * 40;
        ty += Math.cos(t * 0.12 + p * 1.7) * 40;
      }

      const px = pos[ix];
      const py = pos[ix + 1];
      let ax = (tx - px) * (isText ? 0.012 : 0.004);
      let ay = (ty - py) * (isText ? 0.012 : 0.004);

      if (active) {
        const dx = px - mx;
        const dy = py - my;
        const d2 = dx * dx + dy * dy;
        if (d2 < r2 && d2 > 0.01) {
          const d = Math.sqrt(d2);
          const f = (1 - d / radius) * 2.4;
          ax += (dx / d) * f;
          ay += (dy / d) * f;
        }
      }

      vel[iv] = (vel[iv] + ax * dt) * 0.9;
      vel[iv + 1] = (vel[iv + 1] + ay * dt) * 0.9;
      pos[ix] = px + vel[iv] * dt;
      pos[ix + 1] = py + vel[iv + 1] * dt;
    }
    (g.attributes.position as THREE.BufferAttribute).needsUpdate = true;
  });

  return (
    <points material={material} frustumCulled={false}>
      <bufferGeometry ref={geom} key={state.n}>
        <bufferAttribute attach="attributes-position" args={[state.pos, 3]} />
        <bufferAttribute attach="attributes-aSize" args={[state.sizes, 1]} />
        <bufferAttribute attach="attributes-aColor" args={[state.colors, 3]} />
      </bufferGeometry>
    </points>
  );
}

/** Interactive particle field that assembles `text` and reacts to the pointer. */
export default function ParticleField({ text }: { text: string }) {
  // Wait for web fonts so the sampled glyphs use the real typeface.
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let alive = true;
    document.fonts.ready.then(() => alive && setReady(true));
    return () => {
      alive = false;
    };
  }, []);
  if (!ready) return null;
  return (
    <Canvas
      orthographic
      dpr={[1, 2]}
      camera={{ position: [0, 0, 100], zoom: 1 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      className="!absolute inset-0"
      aria-hidden
    >
      <Particles text={text} />
    </Canvas>
  );
}
