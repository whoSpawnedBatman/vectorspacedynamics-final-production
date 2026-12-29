'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const VERT = `#version 300 es
in vec2 a_pos;
out vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAG = `#version 300 es
precision highp float;

in vec2 v_uv;
out vec4 fragColor;

uniform vec2 u_res;
uniform float u_reveal; // 0.0 (dark limb) -> 1.0 (full sunrise composition)

float ditherHash(vec2 p) {
  return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453123);
}

// Exact circumcircle passing through three aspect-corrected horizon points
bool circumcircle(vec2 a, vec2 b, vec2 c, out vec2 center, out float radius) {
  float d = 2.0 * (a.x * (b.y - c.y) + b.x * (c.y - a.y) + c.x * (a.y - b.y));
  if (abs(d) < 1e-6) return false;
  float a2 = dot(a, a);
  float b2 = dot(b, b);
  float c2 = dot(c, c);
  center.x = (a2 * (b.y - c.y) + b2 * (c.y - a.y) + c2 * (a.y - b.y)) / d;
  center.y = (a2 * (c.x - b.x) + b2 * (a.x - c.x) + c2 * (b.x - a.x)) / d;
  radius = length(a - center);
  return true;
}

void main() {
  vec2 uv = v_uv;
  float aspect = u_res.x / max(u_res.y, 1.0);
  vec2 p = vec2(uv.x * aspect, uv.y);

  // Concept 01 sweeping horizon geometry (measured from viewport TOP: y = 1 - pct):
  // Left edge: 100% from top (exact bottom-left corner, y = 0.0)
  // Centre:    75% from top (y = 0.25)
  // Right edge: 69% from top (y = 0.31)
  vec2 ptA = vec2(0.0 * aspect, 0.0);
  vec2 ptB = vec2(0.5 * aspect, 0.25);
  vec2 ptC = vec2(1.0 * aspect, 0.31);

  vec2 center;
  float radius;
  circumcircle(ptA, ptB, ptC, center, radius);

  vec2 d = p - center;
  float dist = length(d);
  float h = dist - radius; // < 0 inside planet (pure black), > 0 in space

  // Scroll-driven reveal choreography:
  // 0.00-0.20: Almost complete darkness (limb at 12-18%)
  // 0.20-0.45: Gradually illuminate curved blue atmosphere
  // 0.45-0.70: Small warm-white sun begins emerging from behind horizon
  // 0.70-0.90: Soft golden-white atmospheric scattering increases
  // 0.90-1.00: Settle into final composition
  float r = clamp(u_reveal, 0.0, 1.0);
  float limbIntensity = mix(0.14, 1.0, smoothstep(0.16, 0.48, r));
  float sunEmerge = smoothstep(0.45, 0.76, r);
  float sunScatter = smoothstep(0.68, 0.96, r);

  // Sunrise positioned ~88% from the left, directly on the atmospheric edge
  float sunX = 0.88 * aspect;
  float dySun = sqrt(max(0.0001, radius * radius - pow(sunX - center.x, 2.0)));
  vec2 limbSunPt = vec2(sunX, center.y + dySun);
  vec2 sunNormal = normalize(limbSunPt - center);

  // Keep consistent atmospheric thickness across desktop & mobile (normalize to height scale)
  float scaleFactor = mix(1.0, 0.78, smoothstep(1.1, 0.5, aspect));
  float hScaled = h / scaleFactor;

  // Sun rises from just behind the black horizon edge -> crests directly on the limb
  float sunElevation = mix(-0.020, 0.001, sunEmerge) * scaleFactor;
  vec2 sunP = limbSunPt + sunNormal * sunElevation;
  float sunDist = length(p - sunP) / scaleFactor;
  float limbSunDist = length(p - limbSunPt) / scaleFactor;

  vec3 col = vec3(0.0);

  // Three preserved atmospheric layers with smooth photographic falloff into pure black
  // Planet interior (h < 0) stays completely #000000 with razor-thin edge anti-aliasing
  float hOut = max(hScaled, 0.0);
  float innerCut = smoothstep(-0.0028, 0.0002, hScaled);

  float rimHair = exp(-abs(hScaled) * 360.0) * smoothstep(-0.0032, 0.0, hScaled);
  float rimThin = exp(-hOut * 95.0) * smoothstep(-0.0045, 0.0005, hScaled);
  float rimSoft = exp(-hOut * 30.0) * smoothstep(-0.006, 0.0015, hScaled);

  // Subtle warm shift along the limb near the sunrise as sun emerges
  float warmZone = smoothstep(0.24, 0.02, limbSunDist) * (0.35 + 0.65 * sunScatter);
  vec3 rimCoreCol = mix(vec3(0.42, 0.80, 1.0), vec3(1.0, 0.91, 0.74), warmZone);
  vec3 rimBlueCol = mix(vec3(0.08, 0.48, 0.98), vec3(0.88, 0.58, 0.28), warmZone * 0.62);

  col += rimCoreCol * rimHair * 0.92 * limbIntensity;
  col += vec3(0.18, 0.62, 1.0) * rimThin * 0.66 * limbIntensity;
  col += rimBlueCol * rimSoft * 0.36 * limbIntensity;

  // Sunrise: small white-hot core + restrained warm golden-white radial diffusion
  // Naturally occluded behind the black planetary horizon (innerCut)
  float sunCore = exp(-sunDist * 58.0);
  float sunInner = exp(-sunDist * 20.0);
  float sunHalo = exp(-sunDist * 6.8);

  float sunCoreAmt = sunEmerge * 1.45;
  float sunInnerAmt = (sunEmerge * 0.42 + sunScatter * 0.38);
  float sunHaloAmt = sunScatter * 0.24;

  // Slight soft bleed along the horizon tangents right at the limb
  float limbGlow = exp(-limbSunDist * 5.2) * exp(-hOut * 22.0) * sunScatter;

  col += vec3(1.0, 0.98, 0.92) * sunCore * sunCoreAmt * innerCut;
  col += vec3(1.0, 0.78, 0.44) * sunInner * sunInnerAmt * innerCut;
  col += vec3(0.92, 0.56, 0.22) * sunHalo * sunHaloAmt * smoothstep(-0.004, 0.015, hScaled);
  col += vec3(0.95, 0.68, 0.34) * limbGlow * 0.22 * innerCut;

  // Guarantee upper region stays pure #000000 black with smooth fade
  float upperClear = smoothstep(0.60, 0.25, hScaled);
  col *= upperClear;

  // Guarantee planetary interior below the horizon is strictly #000000
  col *= smoothstep(-0.0028, 0.0002, hScaled);

  // Restrained photographic tone map to prevent overexposure
  col = col / (1.0 + col * 0.34);

  // Minimal deterministic dither to prevent 8-bit gradient banding
  float dither = (ditherHash(gl_FragCoord.xy) - 0.5) / 255.0;
  fragColor = vec4(clamp(col + dither, 0.0, 1.0), 1.0);
}
`;

export function OrbitalSunrise({
  className = '',
  reveal,
}: {
  className?: string;
  reveal?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const gl = canvas.getContext('webgl2', {
      antialias: false,
      alpha: false,
      powerPreference: 'high-performance',
    });

    if (!gl) {
      setFallback(true);
      return;
    }

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        console.error('OrbitalSunrise shader compile error:', gl.getShaderInfoLog(sh));
        gl.deleteShader(sh);
        return null;
      }
      return sh;
    };

    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) {
      setFallback(true);
      return;
    }

    const prog = gl.createProgram();
    if (!prog) {
      setFallback(true);
      return;
    }
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.error('OrbitalSunrise link error:', gl.getProgramInfoLog(prog));
      setFallback(true);
      return;
    }

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    const posLoc = gl.getAttribLocation(prog, 'a_pos');
    const resLoc = gl.getUniformLocation(prog, 'u_res');
    const revealLoc = gl.getUniformLocation(prog, 'u_reveal');

    let disposed = false;
    let contextLost = false;
    let currentReveal = typeof reveal === 'number' ? reveal : prefersReduced ? 1 : 0;

    const resize = () => {
      if (disposed || contextLost) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
    };

    const drawFrame = (rVal: number) => {
      if (disposed || contextLost) return;
      gl.useProgram(prog);
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.enableVertexAttribArray(posLoc);
      gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);
      gl.uniform2f(resLoc, canvas.width, canvas.height);
      gl.uniform1f(revealLoc, rVal);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    // Expose a clean debug hook on the canvas element for deterministic verification
    const setRevealValue = (v: number) => {
      currentReveal = Math.max(0, Math.min(1, v));
      drawFrame(currentReveal);
    };
    (canvas as HTMLCanvasElement & { __setReveal?: (v: number) => void }).__setReveal = setRevealValue;

    resize();
    drawFrame(currentReveal);

    const ro = new ResizeObserver(() => {
      resize();
      drawFrame(currentReveal);
    });
    ro.observe(canvas);

    // ScrollTrigger integration (only when reveal prop is not externally fixed and motion is allowed)
    let st: ScrollTrigger | null = null;
    if (typeof reveal !== 'number' && !prefersReduced) {
      const triggerEl = canvas.closest('section') || canvas;
      const state = { reveal: 0 };
      const tween = gsap.to(state, {
        reveal: 1,
        ease: 'none',
        onUpdate: () => {
          currentReveal = state.reveal;
          drawFrame(currentReveal);
        },
        scrollTrigger: {
          trigger: triggerEl,
          start: 'top 90%',
          end: 'top 10%',
          scrub: 0.8,
          pin: false,
        },
      });
      st = tween.scrollTrigger ?? null;
    }

    const onContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
      setFallback(true);
    };
    const onContextRestored = () => {
      contextLost = false;
      setFallback(false);
    };
    canvas.addEventListener('webglcontextlost', onContextLost);
    canvas.addEventListener('webglcontextrestored', onContextRestored);

    return () => {
      disposed = true;
      st?.kill();
      ro.disconnect();
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);
      delete (canvas as HTMLCanvasElement & { __setReveal?: (v: number) => void }).__setReveal;
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [reveal]);

  if (fallback) {
    return (
      <div
        className={className}
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 35% 18% at 88% 71%, rgba(255, 240, 200, 0.72) 0%, rgba(255, 165, 70, 0.25) 38%, transparent 72%), radial-gradient(ellipse 130% 42% at 68% 92%, rgba(26, 128, 255, 0.42) 0%, rgba(12, 62, 165, 0.16) 44%, #000000 76%)',
          pointerEvents: 'none',
        }}
      />
    );
  }

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
