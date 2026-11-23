"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { createPortal } from "react-dom";
import * as THREE from "three";
import { FastForward } from "lucide-react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { playWarpSound } from "@/lib/kids/sound";
import { cancelSpeech } from "@/lib/kids/speech";
import { useMusicContext } from "@/components/kids/layout/background-music";

export interface CosmicWarpOverlayProps {
  isOpen: boolean;
  direction?: "departure" | "arrival";
  destinationName?: string;
  destinationColor?: string; // hex string, e.g. '#EF4444'
  onComplete: () => void;
  className?: string;
}

export const WARP_STORAGE_KEY = "kids-warp-enabled";

export function CosmicWarpOverlay({
  isOpen,
  direction = "departure",
  destinationName,
  destinationColor = "#38BDF8",
  onComplete,
  className = "",
}: CosmicWarpOverlayProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const musicCtx = useMusicContext();
  const [warpEnabled, setWarpEnabled] = useState(() => {
    if (typeof window !== "undefined") {
      try {
        const saved = localStorage.getItem(WARP_STORAGE_KEY);
        if (saved !== null) {
          return saved === "true";
        }
      } catch {
        // localStorage access blocked
      }
    }
    return true;
  });
  const [mounted, setMounted] = useState(false);

  // Set mounted state for safe client-side portal rendering
  useEffect(() => {
    setMounted(true);
  }, []);

  const shouldBypass = prefersReducedMotion || !warpEnabled;

  const handleSkip = useCallback(() => {
    onComplete();
  }, [onComplete]);

  // Escape key listener for keyboard accessibility
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        handleSkip();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, handleSkip]);

  // Main Three.js Starfield & Procedural Audio lifecycle
  useEffect(() => {
    if (!isOpen || !mounted) return;

    // Fast-path for reduced motion / disabled warp cutscenes (<150ms crossfade jump)
    if (shouldBypass) {
      const timer = setTimeout(() => {
        onComplete();
      }, 100);
      return () => clearTimeout(timer);
    }

    // Audio Coordination (cancel ongoing TTS, duck background music)
    try {
      cancelSpeech();
    } catch {
      // Graceful fallback
    }

    try {
      musicCtx?.setDucked(true);
    } catch {
      // Graceful fallback
    }

    // Play procedural Web Audio synthesis
    const stopSound = playWarpSound({ direction, duration: 1.8 });

    const container = containerRef.current;
    if (!container) return;

    const width = window.innerWidth || 1280;
    const height = window.innerHeight || 720;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x020617); // Deep cosmic void

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 2000);
    camera.position.set(0, 0, 0);

    // 1. Setup Three.js Scene, Camera, Renderer
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        powerPreference: "high-performance",
      });
    } catch {
      // If WebGL creation fails, complete gracefully
      const timer = setTimeout(() => {
        onComplete();
      }, 50);
      return () => clearTimeout(timer);
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    // 2. Pre-allocate LineSegments star geometry (capped <= 2000)
    const STAR_COUNT = 1500;
    const positions = new Float32Array(STAR_COUNT * 6); // 2 vertices per line (tail + head)
    const colors = new Float32Array(STAR_COUNT * 6);

    const baseColor = new THREE.Color(0xe0f2fe); // Icy white
    let destColor: THREE.Color;
    try {
      destColor = new THREE.Color(destinationColor || "#38BDF8");
    } catch {
      destColor = new THREE.Color("#38BDF8");
    }

    const starZSpeed = new Float32Array(STAR_COUNT);

    for (let i = 0; i < STAR_COUNT; i++) {
      const i6 = i * 6;
      const x = (Math.random() - 0.5) * 1200;
      const y = (Math.random() - 0.5) * 1200;
      const z = -Math.random() * 1500;

      // Tail vertex (x1, y1, z1)
      positions[i6] = x;
      positions[i6 + 1] = y;
      positions[i6 + 2] = z;

      // Head vertex (x2, y2, z2)
      positions[i6 + 3] = x;
      positions[i6 + 4] = y;
      positions[i6 + 5] = z;

      // Color tint interpolation towards destination planet color
      const tintFactor = Math.random() * 0.8;
      const c = baseColor.clone().lerp(destColor, tintFactor);

      colors[i6] = c.r;
      colors[i6 + 1] = c.g;
      colors[i6 + 2] = c.b;

      colors[i6 + 3] = c.r;
      colors[i6 + 4] = c.g;
      colors[i6 + 5] = c.b;

      starZSpeed[i] = 12 + Math.random() * 18;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const material = new THREE.LineBasicMaterial({
      vertexColors: true,
      blending: THREE.AdditiveBlending,
      transparent: true,
      opacity: 0.85,
    });

    const starLines = new THREE.LineSegments(geometry, material);
    scene.add(starLines);

    let animationFrameId: number;
    const startTime = performance.now();
    const TOTAL_DURATION = 1800; // 1.8 seconds per D-01

    // Handle viewport resize dynamically
    const handleResize = () => {
      if (!renderer || !camera) return;
      const newWidth = window.innerWidth || 1280;
      const newHeight = window.innerHeight || 720;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };
    window.addEventListener("resize", handleResize);

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / TOTAL_DURATION, 1.0);

      // Relativistic FOV dilation (50° -> 105° -> 50°)
      let currentFov = 50;
      if (progress < 0.3) {
        currentFov = 50 + (progress / 0.3) * 55; // 50° to 105°
      } else if (progress < 0.7) {
        currentFov = 105;
      } else {
        currentFov = 105 - ((progress - 0.7) / 0.3) * 55; // 105° to 50°
      }
      camera.fov = currentFov;
      camera.updateProjectionMatrix();

      // Velocity curve (ease-in acceleration, hyperspace sustained, deceleration)
      let speedFactor = 1.0;
      if (direction === "departure") {
        speedFactor =
          progress < 0.3
            ? (progress / 0.3) * 4
            : 4 - ((progress - 0.3) / 0.7) * 2;
      } else {
        // Arrival: starts fast and smoothly decelerates to orbital entry
        speedFactor = progress < 0.5 ? 4 - (progress / 0.5) * 3 : 1.0;
      }

      const posAttr = geometry.attributes.position as THREE.BufferAttribute;
      const posArray = posAttr.array as Float32Array;

      for (let i = 0; i < STAR_COUNT; i++) {
        const i6 = i * 6;
        const speed = starZSpeed[i] * speedFactor;

        posArray[i6 + 2] += speed; // Tail moves
        posArray[i6 + 5] += speed * 1.6; // Head stretches forward into streak

        // Recycle star when passing behind camera
        if (posArray[i6 + 2] > 50) {
          const z = -1500;
          posArray[i6 + 2] = z;
          posArray[i6 + 5] = z;
        }
      }
      posAttr.needsUpdate = true;

      renderer.render(scene, camera);

      if (progress < 1.0) {
        animationFrameId = requestAnimationFrame(animate);
      } else {
        onComplete();
      }
    };

    animationFrameId = requestAnimationFrame(animate);

    // Strict cleanup on unmount, skip, or completion
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);

      try {
        stopSound();
      } catch {
        // Fallback
      }

      try {
        musicCtx?.setDucked(false);
      } catch {
        // Fallback
      }

      // Dispose GPU resources
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (typeof renderer.forceContextLoss === "function") {
        renderer.forceContextLoss();
      }

      if (
        renderer.domElement &&
        container &&
        container.contains(renderer.domElement)
      ) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [
    isOpen,
    mounted,
    direction,
    destinationColor,
    shouldBypass,
    onComplete,
    musicCtx,
  ]);

  if (!isOpen) return null;

  const content = (
    <div
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-label="Penerbangan Kosmik"
      data-testid="cosmic-warp-overlay"
      className={`fixed inset-0 z-[9999] bg-[#020617] flex items-center justify-center overflow-hidden ${className}`}
    >
      {/* Accessible Skip Button (min >= 44x44px per WCAG / WARP-03) */}
      <button
        type="button"
        onClick={handleSkip}
        data-testid="warp-skip-button"
        className="absolute top-6 right-6 z-10 min-h-[44px] min-w-[44px] px-4 py-2 bg-slate-900/80 border border-slate-700 hover:border-amber-400 text-amber-300 rounded-xl font-bold flex items-center gap-2 backdrop-blur-md shadow-lg active:scale-95 transition-all text-sm cursor-pointer select-none"
        aria-label="Langkau cutscene penerbangan"
      >
        <FastForward className="w-5 h-5 text-amber-400" />
        <span>Langkau / Skip</span>
        <span className="text-xs text-slate-400 bg-slate-800 px-1.5 py-0.5 rounded border border-slate-600 font-mono">
          Esc
        </span>
      </button>

      {/* Destination Telemetry Banner */}
      {destinationName && (
        <div
          data-testid="warp-telemetry-banner"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 pointer-events-none text-center select-none"
        >
          <p className="text-xs uppercase tracking-widest text-slate-400 font-mono">
            {direction === "departure" ? "Penerbangan Ke" : "Menghampiri"}
          </p>
          <h2 className="text-xl md:text-2xl font-black text-white tracking-wider uppercase drop-shadow-[0_0_12px_rgba(56,189,248,0.5)]">
            {destinationName}
          </h2>
        </div>
      )}
    </div>
  );

  // Render via React Portal into document.body when available in browser
  if (mounted && typeof document !== "undefined" && document.body) {
    return createPortal(content, document.body);
  }

  return content;
}
