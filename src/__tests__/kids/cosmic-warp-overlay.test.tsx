import React from "react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, cleanup, fireEvent, act } from "@testing-library/react";

// Mock state hooks and functions
const mockReducedMotion = vi.hoisted(() => ({
  prefersReduced: false,
}));

const mockMusicContext = vi.hoisted(() => ({
  setDucked: vi.fn(),
}));

const mockSpeech = vi.hoisted(() => ({
  cancelSpeech: vi.fn(),
}));

const mockSound = vi.hoisted(() => ({
  stopWarpSound: vi.fn(),
  playWarpSound: vi.fn(),
}));

const mockThreeSpies = vi.hoisted(() => ({
  geometryDispose: vi.fn(),
  materialDispose: vi.fn(),
  rendererDispose: vi.fn(),
  forceContextLoss: vi.fn(),
  lastLineBasicMaterial: null as any,
  lastBufferGeometry: null as any,
  lastPerspectiveCamera: null as any,
}));

vi.mock("@/hooks/use-reduced-motion", () => ({
  useReducedMotion: () => mockReducedMotion.prefersReduced,
}));

vi.mock("@/components/kids/layout/background-music", () => ({
  useMusicContext: () => mockMusicContext,
}));

vi.mock("@/lib/kids/speech", () => ({
  cancelSpeech: () => mockSpeech.cancelSpeech(),
}));

vi.mock("@/lib/kids/sound", () => ({
  playWarpSound: (...args: any[]) => {
    mockSound.playWarpSound(...args);
    return mockSound.stopWarpSound;
  },
}));

// Mock Three.js
vi.mock("three", async (importOriginal) => {
  const actual = await importOriginal<typeof import("three")>();

  class MockWebGLRenderer {
    domElement = document.createElement("canvas");
    setSize = vi.fn();
    setPixelRatio = vi.fn();
    render = vi.fn();
    dispose = () => mockThreeSpies.rendererDispose();
    forceContextLoss = () => mockThreeSpies.forceContextLoss();
  }

  class MockBufferGeometry extends actual.BufferGeometry {
    dispose = () => {
      super.dispose();
      mockThreeSpies.geometryDispose();
    };
    constructor() {
      super();
      mockThreeSpies.lastBufferGeometry = this;
    }
  }

  class MockLineBasicMaterial extends actual.LineBasicMaterial {
    dispose = () => {
      super.dispose();
      mockThreeSpies.materialDispose();
    };
    constructor(parameters?: any) {
      super(parameters);
      mockThreeSpies.lastLineBasicMaterial = this;
    }
  }

  class MockPerspectiveCamera extends actual.PerspectiveCamera {
    updateProjectionMatrix = vi.fn();
    constructor(...args: any[]) {
      super(...args);
      mockThreeSpies.lastPerspectiveCamera = this;
    }
  }

  return {
    ...actual,
    WebGLRenderer: MockWebGLRenderer,
    BufferGeometry: MockBufferGeometry,
    LineBasicMaterial: MockLineBasicMaterial,
    PerspectiveCamera: MockPerspectiveCamera,
  };
});

import {
  CosmicWarpOverlay,
  WARP_STORAGE_KEY,
} from "@/components/kids/transitions/cosmic-warp-overlay";

describe("CosmicWarpOverlay Component (WARP-01, WARP-03)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
    mockReducedMotion.prefersReduced = false;
    mockSound.stopWarpSound = vi.fn();

    // Mock requestAnimationFrame / cancelAnimationFrame
    vi.stubGlobal(
      "requestAnimationFrame",
      vi.fn((cb) => setTimeout(() => cb(performance.now()), 16) as unknown as number)
    );
    vi.stubGlobal(
      "cancelAnimationFrame",
      vi.fn((id) => clearTimeout(id as unknown as NodeJS.Timeout))
    );
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  it("renders nothing when isOpen is false", () => {
    const onComplete = vi.fn();
    render(
      <CosmicWarpOverlay
        isOpen={false}
        destinationName="Marikh"
        onComplete={onComplete}
      />
    );

    expect(screen.queryByTestId("cosmic-warp-overlay")).toBeNull();
    expect(onComplete).not.toHaveBeenCalled();
    expect(mockSound.playWarpSound).not.toHaveBeenCalled();
  });

  it("mounts full overlay, triggers audio ducking, cancels speech, and initiates Three.js starfield when open", () => {
    const onComplete = vi.fn();
    render(
      <CosmicWarpOverlay
        isOpen={true}
        direction="departure"
        destinationName="Marikh"
        destinationColor="#EF4444"
        onComplete={onComplete}
      />
    );

    // Dialog overlay is rendered
    expect(screen.getByTestId("cosmic-warp-overlay")).toBeInTheDocument();
    expect(screen.getByTestId("warp-telemetry-banner")).toHaveTextContent("Marikh");
    expect(screen.getByTestId("warp-telemetry-banner")).toHaveTextContent("Penerbangan Ke");

    // Speech and audio coordination
    expect(mockSpeech.cancelSpeech).toHaveBeenCalledTimes(1);
    expect(mockMusicContext.setDucked).toHaveBeenCalledWith(true);
    expect(mockSound.playWarpSound).toHaveBeenCalledWith(
      expect.objectContaining({ direction: "departure", duration: 1.8 })
    );

    // Canvas element appended
    const canvas = document.querySelector("canvas");
    expect(canvas).toBeInTheDocument();
  });

  it("has accessible >=44x44px skip button and clicking it immediately completes transition", () => {
    const onComplete = vi.fn();
    render(
      <CosmicWarpOverlay
        isOpen={true}
        destinationName="Musytari"
        onComplete={onComplete}
      />
    );

    const skipBtn = screen.getByTestId("warp-skip-button");
    expect(skipBtn).toBeInTheDocument();

    // Verify minimum 44x44px sizing classes for touch target
    expect(skipBtn.className).toContain("min-h-[44px]");
    expect(skipBtn.className).toContain("min-w-[44px]");
    expect(skipBtn).toHaveTextContent("Langkau / Skip");
    expect(skipBtn).toHaveTextContent("Esc");

    // Click skip
    fireEvent.click(skipBtn);
    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it("listens for Escape key and invokes onComplete immediately", () => {
    const onComplete = vi.fn();
    render(
      <CosmicWarpOverlay
        isOpen={true}
        destinationName="Saturnus"
        onComplete={onComplete}
      />
    );

    fireEvent.keyDown(window, { key: "Escape" });
    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it("bypasses Three.js starfield when useReducedMotion() is true (<150ms jump per WCAG 2.3.3)", () => {
    vi.useFakeTimers();
    mockReducedMotion.prefersReduced = true;

    const onComplete = vi.fn();
    render(
      <CosmicWarpOverlay
        isOpen={true}
        destinationName="Neptun"
        onComplete={onComplete}
      />
    );

    // Sound and WebGL should NOT be initialized
    expect(mockSound.playWarpSound).not.toHaveBeenCalled();
    expect(document.querySelector("canvas")).toBeNull();

    // Fast-path timer triggers completion within 100ms
    expect(onComplete).not.toHaveBeenCalled();
    act(() => {
      vi.advanceTimersByTime(110);
    });
    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it("bypasses Three.js starfield when localStorage['kids-warp-enabled'] is 'false'", () => {
    vi.useFakeTimers();
    localStorage.setItem(WARP_STORAGE_KEY, "false");

    const onComplete = vi.fn();
    render(
      <CosmicWarpOverlay
        isOpen={true}
        destinationName="Zuhal"
        onComplete={onComplete}
      />
    );

    // WebGL canvas NOT mounted
    expect(document.querySelector("canvas")).toBeNull();
    expect(mockSound.playWarpSound).not.toHaveBeenCalled();

    act(() => {
      vi.advanceTimersByTime(110);
    });
    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it("disposes geometry, material, renderer, and resets music ducking on unmount", () => {
    const onComplete = vi.fn();
    const { unmount } = render(
      <CosmicWarpOverlay
        isOpen={true}
        destinationName="Marikh"
        onComplete={onComplete}
      />
    );

    expect(mockThreeSpies.geometryDispose).not.toHaveBeenCalled();
    expect(mockThreeSpies.rendererDispose).not.toHaveBeenCalled();

    unmount();

    expect(mockThreeSpies.geometryDispose).toHaveBeenCalled();
    expect(mockThreeSpies.materialDispose).toHaveBeenCalled();
    expect(mockThreeSpies.rendererDispose).toHaveBeenCalled();
    expect(mockThreeSpies.forceContextLoss).toHaveBeenCalled();
    expect(mockSound.stopWarpSound).toHaveBeenCalled();
    expect(mockMusicContext.setDucked).toHaveBeenCalledWith(false);
  });

  it("applies destination color tinting to vertex buffer attributes", () => {
    const onComplete = vi.fn();
    render(
      <CosmicWarpOverlay
        isOpen={true}
        destinationName="Marikh"
        destinationColor="#EF4444"
        onComplete={onComplete}
      />
    );

    const geom = mockThreeSpies.lastBufferGeometry;
    expect(geom).toBeDefined();
    const colorAttr = geom.getAttribute("color");
    expect(colorAttr).toBeDefined();
    expect(colorAttr.count).toBe(1500 * 2); // 3000 vertices
  });

  it("displays correct telemetry banner for arrival direction", () => {
    render(
      <CosmicWarpOverlay
        isOpen={true}
        direction="arrival"
        destinationName="Bumi"
        onComplete={vi.fn()}
      />
    );

    expect(screen.getByTestId("warp-telemetry-banner")).toHaveTextContent("Bumi");
    expect(screen.getByTestId("warp-telemetry-banner")).toHaveTextContent("Menghampiri");
  });
});
