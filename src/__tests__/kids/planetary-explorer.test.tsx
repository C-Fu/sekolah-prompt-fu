import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import enMessages from '@/../messages/en.json';
import msMessages from '@/../messages/ms.json';
import { PLANET_WORLDS } from '@/lib/kids/planets';

// Dynamic locale mock supporting 'en' and 'ms'
const intlState = vi.hoisted(() => ({
  locale: 'en',
}));

vi.mock('next-intl', () => {
  return {
    useLocale: () => intlState.locale,
    useTranslations: (namespace?: string) => {
      const messages = (intlState.locale === 'ms' ? msMessages : enMessages) as Record<string, unknown>;
      return (key: string, values?: Record<string, unknown>) => {
        const fullKey = namespace ? `${namespace}.${key}` : key;
        const keys = fullKey.split('.');
        let val: unknown = messages;
        for (const k of keys) {
          if (val && typeof val === 'object') {
            val = (val as Record<string, unknown>)[k];
          } else {
            val = undefined;
            break;
          }
        }
        if (typeof val === 'string') {
          if (values) {
            return Object.entries(values).reduce(
              (acc, [vKey, vVal]) => acc.replace(`{${vKey}}`, String(vVal)),
              val
            );
          }
          return val;
        }
        return key;
      };
    },
  };
});

// Mock next/navigation useRouter
const pushMock = vi.fn();
vi.mock('next/navigation', () => ({
  useRouter: () => ({
    push: pushMock,
  }),
}));

// Mock CosmicWarpOverlay for PlanetaryExplorer test harness
vi.mock('@/components/kids/transitions/cosmic-warp-overlay', () => ({
  CosmicWarpOverlay: ({ isOpen, direction, destinationName, onComplete }: any) => {
    if (!isOpen) return null;
    return (
      <div data-testid="cosmic-warp-overlay" data-direction={direction} data-destination={destinationName}>
        <span>Warp Overlay</span>
        <button data-testid="warp-skip-button" onClick={onComplete}>
          Skip
        </button>
      </div>
    );
  },
}));

// Dynamic mock state for Three.js WebGLRenderer testing
const threeMockState = vi.hoisted(() => ({
  shouldThrow: false,
}));

// Mock Three.js WebGLRenderer and OrbitControls for Node/JSDOM testing environment per D-04
vi.mock('three', async (importOriginal) => {
  const actual = await importOriginal<typeof import('three')>();
  class MockWebGLRenderer {
    domElement = document.createElement('canvas');
    setSize = vi.fn();
    setPixelRatio = vi.fn();
    render = vi.fn();
    dispose = vi.fn();
    constructor() {
      if (threeMockState.shouldThrow) {
        throw new Error('WebGL creation failed');
      }
    }
  }
  return {
    ...actual,
    WebGLRenderer: MockWebGLRenderer,
  };
});

vi.mock('three/examples/jsm/controls/OrbitControls.js', () => {
  return {
    OrbitControls: vi.fn().mockImplementation(() => ({
      enableDamping: true,
      dampingFactor: 0.05,
      update: vi.fn(),
      dispose: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      target: { set: vi.fn() },
    })),
  };
});

import { PlanetaryExplorer } from '@/components/kids/planets/planetary-explorer';
import PlanetsPage, { metadata } from '@/app/planets/page';

describe('PlanetaryExplorer Integration (THREE-04, D-01, D-03)', () => {
  beforeEach(() => {
    intlState.locale = 'en';
    global.ResizeObserver = class ResizeObserver {
      observe = vi.fn();
      unobserve = vi.fn();
      disconnect = vi.fn();
    };
  });

  afterEach(() => {
    cleanup();
    vi.clearAllMocks();
  });

  it('renders in Solar System mode by default with header and 5 planet pills', () => {
    render(<PlanetaryExplorer />);

    // Container and header banner
    expect(screen.getByTestId('planetary-explorer-root')).toBeInTheDocument();
    expect(screen.getByTestId('solar-system-header')).toBeInTheDocument();
    expect(screen.getByText('Solar System Explorer')).toBeInTheDocument();

    // Map return link
    expect(screen.getByTestId('back-to-map-link')).toBeInTheDocument();

    // Bottom selector bar with all 5 planet pills
    const selectorBar = screen.getByTestId('planet-selector-bar');
    expect(selectorBar).toBeInTheDocument();

    PLANET_WORLDS.forEach((world) => {
      const pill = screen.getByTestId(`planet-pill-${world.id}`);
      expect(pill).toBeInTheDocument();
      expect(pill).toHaveTextContent(world.celestialBody);
    });

    // Cartography HUD should not be mounted initially
    expect(screen.queryByTestId('planetary-hud-root')).toBeNull();
  });

  it('transitions into Planet Cartography mode and displays HUD when a planet pill is clicked', () => {
    render(<PlanetaryExplorer />);

    // Click Mars pill
    const marsPill = screen.getByTestId('planet-pill-mars-english');
    fireEvent.click(marsPill);

    // Solar system header should no longer be visible
    expect(screen.queryByTestId('solar-system-header')).toBeNull();

    // Planetary HUD overlay should be mounted
    const hud = screen.getByTestId('planetary-hud-root');
    expect(hud).toBeInTheDocument();

    // Active world should be Mars with English subject
    const marsWorld = PLANET_WORLDS.find((p) => p.id === 'mars-english')!;
    expect(screen.getByText(new RegExp(`${marsWorld.celestialBody} //`, 'i'))).toBeInTheDocument();

    // Telemetry card should display first feature by default
    const telemetryCard = screen.getByTestId('telemetry-card');
    expect(telemetryCard).toBeInTheDocument();
    expect(telemetryCard).toHaveTextContent(marsWorld.features[0].name);

    // Sidebar should display all 7 features of Mars
    expect(screen.getByTestId('province-sidebar')).toBeInTheDocument();
    marsWorld.features.forEach((feat) => {
      expect(screen.getByTestId(`feature-button-${feat.id}`)).toBeInTheDocument();
    });
  });

  it('returns to Solar System mode when clicking Return to Orbit in the cartography HUD', () => {
    render(
      <PlanetaryExplorer
        initialMode="planet-cartography"
        initialPlanetId="mars-english"
      />
    );

    // Initially in cartography mode
    expect(screen.getByTestId('planetary-hud-root')).toBeInTheDocument();

    // Click Return to Orbit button
    const backBtn = screen.getByRole('button', { name: /return to orbit/i });
    fireEvent.click(backBtn);

    // Should transition back to Solar System Overview mode
    expect(screen.queryByTestId('planetary-hud-root')).toBeNull();
    expect(screen.getByTestId('solar-system-header')).toBeInTheDocument();
    expect(screen.getByTestId('planet-selector-bar')).toBeInTheDocument();
  });

  it('updates active feature state symmetrically when selecting a feature button in the HUD', () => {
    render(
      <PlanetaryExplorer
        initialMode="planet-cartography"
        initialPlanetId="mars-english"
      />
    );

    const marsWorld = PLANET_WORLDS.find((p) => p.id === 'mars-english')!;
    const targetFeat = marsWorld.features[2]; // Feature 3 (index 2)

    // Click feature button in sidebar
    const featBtn = screen.getByTestId(`feature-button-${targetFeat.id}`);
    fireEvent.click(featBtn);

    // Telemetry card should update to show target feature name and badge
    const telemetryCard = screen.getByTestId('telemetry-card');
    expect(telemetryCard).toHaveTextContent(targetFeat.name);
    expect(telemetryCard).toHaveTextContent(targetFeat.badge);
    expect(telemetryCard).toHaveTextContent(`${targetFeat.coordinates.lat}°N, ${targetFeat.coordinates.lon}°E`);
  });

  it('triggers onLaunchMission with the active planet and feature when Start Mission is clicked', () => {
    const handleLaunch = vi.fn();
    render(
      <PlanetaryExplorer
        initialMode="planet-cartography"
        initialPlanetId="mars-english"
        onLaunchMission={handleLaunch}
      />
    );

    const marsWorld = PLANET_WORLDS.find((p) => p.id === 'mars-english')!;
    const activeFeat = marsWorld.features[0];

    const launchBtn = screen.getByRole('button', { name: /start mission/i });
    fireEvent.click(launchBtn);

    expect(handleLaunch).toHaveBeenCalledTimes(1);
    expect(handleLaunch).toHaveBeenCalledWith(marsWorld, activeFeat);
  });

  it('routes to the corresponding subject lesson with planets origin when onLaunchMission is not provided (default router)', () => {
    pushMock.mockClear();
    render(
      <PlanetaryExplorer
        initialMode="planet-cartography"
        initialPlanetId="moon-bm"
      />
    );

    const launchBtn = screen.getByRole('button', { name: /start mission/i });
    fireEvent.click(launchBtn);

    // Warp overlay appears and completing it triggers router navigation
    expect(screen.getByTestId('cosmic-warp-overlay')).toBeInTheDocument();
    const skipBtn = screen.getByTestId('warp-skip-button');
    fireEvent.click(skipBtn);

    expect(pushMock).toHaveBeenCalledWith('/level/6-1-bm-kucing-peromfu?origin=planets&world=moon-bm');
  });

  it('renders quick action link to Earth Map in HUD when inspecting Earth', () => {
    render(
      <PlanetaryExplorer
        initialMode="planet-cartography"
        initialPlanetId="earth-prompting"
      />
    );

    const earthMapBtn = screen.getByTestId('hud-to-earth-map-btn');
    expect(earthMapBtn).toBeInTheDocument();
    expect(earthMapBtn).toHaveAttribute('href', '/map');
  });

  it('supports end-to-end text-only planet -> region -> mission navigation without WebGL init (D-05, D-06, D-07, D-08, D-16)', () => {
    pushMock.mockClear();
    render(<PlanetaryExplorer />);

    // 1. Selector bar is mounted initially
    const marsPill = screen.getByTestId('planet-pill-mars-english');
    expect(marsPill).toBeInTheDocument();
    expect(marsPill).toHaveAttribute('aria-pressed', 'false');

    // Focus and click the Mars pill
    marsPill.focus();
    expect(document.activeElement).toBe(marsPill);
    fireEvent.click(marsPill);

    // Chooser remains mounted and focused
    expect(marsPill).toBeInTheDocument();
    expect(document.activeElement).toBe(marsPill);
    expect(marsPill).toHaveAttribute('aria-pressed', 'true');
    expect(marsPill).toHaveTextContent(/selected/i);

    // Persistent polite status announcer announces planet selection
    const status = screen.getByTestId('planetary-status-announcer');
    expect(status).toBeInTheDocument();
    expect(status).toHaveAttribute('role', 'status');
    expect(status).toHaveAttribute('aria-live', 'polite');
    expect(status).toHaveAttribute('aria-atomic', 'true');
    expect(status).toHaveTextContent('Selected: Mars. Choose a region.');

    // Planet selector bar remains present in cartography mode
    expect(screen.getByTestId('planet-selector-bar')).toBeInTheDocument();

    // 2. Choose a region from province sidebar (rendered after chooser in DOM)
    const marsWorld = PLANET_WORLDS.find((p) => p.id === 'mars-english')!;
    const targetFeat = marsWorld.features[1]; // Valles Marineris
    const featBtn = screen.getByTestId(`feature-button-${targetFeat.id}`);
    expect(featBtn).toBeInTheDocument();

    featBtn.focus();
    expect(document.activeElement).toBe(featBtn);
    fireEvent.click(featBtn);

    // Region button has aria-pressed and visible selected indicator, focus retained
    expect(document.activeElement).toBe(featBtn);
    expect(featBtn).toHaveAttribute('aria-pressed', 'true');
    expect(featBtn).toHaveTextContent(/selected/i);

    // Status announcer updates for region selection without shifting focus
    expect(status).toHaveTextContent(`Selected: ${targetFeat.name}. Read the details, then start a mission.`);

    // 3. Launch mission without canvas interaction
    const launchBtn = screen.getByRole('button', { name: /start mission/i });
    fireEvent.click(launchBtn);
    expect(screen.getByTestId('cosmic-warp-overlay')).toBeInTheDocument();
    fireEvent.click(screen.getByTestId('warp-skip-button'));

    expect(pushMock).toHaveBeenCalledTimes(1);
    expect(pushMock).toHaveBeenCalledWith('/level/7-2-creative-writing-routines?origin=planets&world=mars-english');
  });

  it('provides bilingual polite announcements and selected words in Bahasa Melayu (D-07, D-16)', () => {
    intlState.locale = 'ms';
    pushMock.mockClear();

    render(<PlanetaryExplorer />);

    const moonPill = screen.getByTestId('planet-pill-moon-bm');
    moonPill.focus();
    fireEvent.click(moonPill);

    expect(moonPill).toHaveAttribute('aria-pressed', 'true');
    expect(moonPill).toHaveTextContent(/dipilih/i);

    const status = screen.getByTestId('planetary-status-announcer');
    expect(status).toHaveTextContent('Dipilih: Bulan. Pilih kawasan.');

    const moonWorld = PLANET_WORLDS.find((p) => p.id === 'moon-bm')!;
    const firstFeat = moonWorld.features[0];
    const featBtn = screen.getByTestId(`feature-button-${firstFeat.id}`);

    featBtn.focus();
    fireEvent.click(featBtn);

    expect(featBtn).toHaveAttribute('aria-pressed', 'true');
    expect(featBtn).toHaveTextContent(/dipilih/i);
    expect(status).toHaveTextContent(new RegExp(`Dipilih: ${firstFeat.nameMs}\\. Baca butiran, kemudian mula misi\\.`, 'i'));

    const launchBtn = screen.getByRole('button', { name: /mula misi/i });
    fireEvent.click(launchBtn);
    expect(screen.getByTestId('cosmic-warp-overlay')).toBeInTheDocument();
    fireEvent.click(screen.getByTestId('warp-skip-button'));

    expect(pushMock).toHaveBeenCalledWith('/level/6-1-bm-kucing-peromfu?origin=planets&world=moon-bm');
  });

  it('preserves focus and state across repeated chooser clicks, neighboring feature selections, and Return to Orbit (D-07, A11Y-03)', () => {
    pushMock.mockClear();
    render(<PlanetaryExplorer />);

    const marsPill = screen.getByTestId('planet-pill-mars-english');
    marsPill.focus();
    fireEvent.click(marsPill);

    // Initial Mars selection
    expect(document.activeElement).toBe(marsPill);
    expect(marsPill).toHaveAttribute('aria-pressed', 'true');
    const status = screen.getByTestId('planetary-status-announcer');
    expect(status).toHaveTextContent('Selected: Mars. Choose a region.');

    // Repeated click on the same planet pill
    fireEvent.click(marsPill);
    expect(document.activeElement).toBe(marsPill);
    expect(marsPill).toHaveAttribute('aria-pressed', 'true');
    expect(status).toHaveTextContent('Selected: Mars. Choose a region.');

    // Select neighboring features in quick succession
    const marsWorld = PLANET_WORLDS.find((p) => p.id === 'mars-english')!;
    const feat0 = marsWorld.features[0];
    const feat1 = marsWorld.features[1];
    const feat2 = marsWorld.features[2];
    const feat6 = marsWorld.features[6];

    const btn0 = screen.getByTestId(`feature-button-${feat0.id}`);
    const btn1 = screen.getByTestId(`feature-button-${feat1.id}`);
    const btn2 = screen.getByTestId(`feature-button-${feat2.id}`);
    const btn6 = screen.getByTestId(`feature-button-${feat6.id}`);

    // Click feat 0
    btn0.focus();
    fireEvent.click(btn0);
    expect(document.activeElement).toBe(btn0);
    expect(btn0).toHaveAttribute('aria-pressed', 'true');
    expect(btn1).toHaveAttribute('aria-pressed', 'false');

    // Click neighboring feat 1
    btn1.focus();
    fireEvent.click(btn1);
    expect(document.activeElement).toBe(btn1);
    expect(btn0).toHaveAttribute('aria-pressed', 'false');
    expect(btn1).toHaveAttribute('aria-pressed', 'true');
    expect(btn2).toHaveAttribute('aria-pressed', 'false');

    // Click feat 6 (Feature 7, Capstone Boss placeholder without mission)
    btn6.focus();
    fireEvent.click(btn6);
    expect(document.activeElement).toBe(btn6);
    expect(btn1).toHaveAttribute('aria-pressed', 'false');
    expect(btn6).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByTestId('no-mission-reason')).toBeInTheDocument();

    // Click back to feat 1 (Feature 2, active Year 2 mission)
    btn1.focus();
    fireEvent.click(btn1);
    expect(document.activeElement).toBe(btn1);
    expect(btn1).toHaveAttribute('aria-pressed', 'true');
    expect(btn6).toHaveAttribute('aria-pressed', 'false');
    expect(status).toHaveTextContent(`Selected: ${feat1.name}. Read the details, then start a mission.`);

    // Launch mission from selected feature (feat 1, Feature 2)
    const launchBtn = screen.getByRole('button', { name: /start mission/i });
    fireEvent.click(launchBtn);
    expect(screen.getByTestId('cosmic-warp-overlay')).toBeInTheDocument();
    fireEvent.click(screen.getByTestId('warp-skip-button'));
    expect(pushMock).toHaveBeenCalledTimes(1);
    expect(pushMock).toHaveBeenCalledWith('/level/7-2-creative-writing-routines?origin=planets&world=mars-english');

    // Click Return to Orbit
    const backBtn = screen.getByRole('button', { name: /return to orbit/i });
    fireEvent.click(backBtn);

    // Verify back in Solar System mode
    expect(screen.getByTestId('solar-system-header')).toBeInTheDocument();
    expect(screen.getByTestId('back-to-map-link')).toBeInTheDocument();
    expect(screen.queryByTestId('planetary-hud-root')).toBeNull();

    // Verify all pills reset aria-pressed to false
    PLANET_WORLDS.forEach((world) => {
      expect(screen.getByTestId(`planet-pill-${world.id}`)).toHaveAttribute('aria-pressed', 'false');
    });

    // Select another planet from orbit
    pushMock.mockClear();
    const venusPill = screen.getByTestId('planet-pill-venus-matematik');
    venusPill.focus();
    fireEvent.click(venusPill);

    expect(document.activeElement).toBe(venusPill);
    expect(venusPill).toHaveAttribute('aria-pressed', 'true');
    expect(marsPill).toHaveAttribute('aria-pressed', 'false');
    expect(status).toHaveTextContent('Selected: Venus. Choose a region.');

    const venusWorld = PLANET_WORLDS.find((p) => p.id === 'venus-matematik')!;
    const venusFeat0 = venusWorld.features[0];
    const venusBtn0 = screen.getByTestId(`feature-button-${venusFeat0.id}`);
    venusBtn0.focus();
    fireEvent.click(venusBtn0);

    const venusLaunchBtn = screen.getByRole('button', { name: /start mission/i });
    fireEvent.click(venusLaunchBtn);
    expect(screen.getByTestId('cosmic-warp-overlay')).toBeInTheDocument();
    fireEvent.click(screen.getByTestId('warp-skip-button'));
    expect(pushMock).toHaveBeenCalledWith('/level/8-1-matematik-tambah-bintang?origin=planets&world=venus-matematik');
  });

  it('renders localized unavailable guidance and completes text journey when WebGLRenderer throws (D-08, E3 error)', () => {
    const consoleWarnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    threeMockState.shouldThrow = true;

    try {
      pushMock.mockClear();
      render(<PlanetaryExplorer />);

      // Unavailable guidance should be visible
      const notice = screen.getByTestId('webgl-unavailable-notice');
      expect(notice).toBeInTheDocument();
      expect(notice).toHaveTextContent(/Planet view is unavailable/i);

      // Planet selector bar is fully functional
      const marsPill = screen.getByTestId('planet-pill-mars-english');
      expect(marsPill).toBeInTheDocument();
      marsPill.focus();
      fireEvent.click(marsPill);

      // Enters cartography HUD
      expect(screen.getByTestId('planetary-hud-root')).toBeInTheDocument();
      expect(marsPill).toHaveAttribute('aria-pressed', 'true');

      // Region selection works
      const marsWorld = PLANET_WORLDS.find((p) => p.id === 'mars-english')!;
      const featBtn = screen.getByTestId(`feature-button-${marsWorld.features[0].id}`);
      fireEvent.click(featBtn);
      expect(featBtn).toHaveAttribute('aria-pressed', 'true');

      // Launch mission works and is not rerouted
      const launchBtn = screen.getByRole('button', { name: /start mission/i });
      fireEvent.click(launchBtn);
      expect(screen.getByTestId('cosmic-warp-overlay')).toBeInTheDocument();
      fireEvent.click(screen.getByTestId('warp-skip-button'));
      expect(pushMock).toHaveBeenCalledWith('/level/7-1-english-colorful-toys?origin=planets&world=mars-english');
    } finally {
      threeMockState.shouldThrow = false;
      consoleWarnSpy.mockRestore();
    }
  });

  it('renders bilingual WebGL unavailable guidance in Bahasa Melayu (D-08, E3 error, A11Y-04)', () => {
    const consoleWarnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    threeMockState.shouldThrow = true;

    intlState.locale = 'ms';
    try {
      pushMock.mockClear();
      render(<PlanetaryExplorer />);

      const notice = screen.getByTestId('webgl-unavailable-notice');
      expect(notice).toBeInTheDocument();
      expect(notice).toHaveTextContent(/Paparan planet tidak tersedia/i);

      const moonPill = screen.getByTestId('planet-pill-moon-bm');
      fireEvent.click(moonPill);

      const moonWorld = PLANET_WORLDS.find((p) => p.id === 'moon-bm')!;
      const featBtn = screen.getByTestId(`feature-button-${moonWorld.features[0].id}`);
      fireEvent.click(featBtn);

      const launchBtn = screen.getByRole('button', { name: /mula misi/i });
      fireEvent.click(launchBtn);
      expect(screen.getByTestId('cosmic-warp-overlay')).toBeInTheDocument();
      fireEvent.click(screen.getByTestId('warp-skip-button'));
      expect(pushMock).toHaveBeenCalledWith('/level/6-1-bm-kucing-peromfu?origin=planets&world=moon-bm');
    } finally {
      threeMockState.shouldThrow = false;
      consoleWarnSpy.mockRestore();
    }
  });

  it('does not gate text navigation with a scene spinner when scene initialization is delayed or slow (D-05, E3 loading)', () => {
    // When onInit has not run or is delayed, no loading spinner blocks the selector
    render(<PlanetaryExplorer />);

    // Explorer root is mounted immediately after hydration, not gating text controls with a scene spinner
    expect(screen.getByTestId('planetary-explorer-root')).toBeInTheDocument();
    expect(screen.queryByTestId('planetary-explorer-loading')).toBeNull();

    // Text controls are instantly operable
    const venusPill = screen.getByTestId('planet-pill-venus-matematik');
    expect(venusPill).toBeInTheDocument();
    fireEvent.click(venusPill);

    expect(screen.getByTestId('planetary-hud-root')).toBeInTheDocument();
    expect(venusPill).toHaveAttribute('aria-pressed', 'true');
  });

  describe('Outer Planet Mission Routing (ROUTE-01, D-03)', () => {
    const outerTestCases = [
      {
        id: 'jupiter-sains',
        expectedRoute: '/level/10-1-sains-benda-hidup?origin=planets&world=jupiter-sains',
      },
      {
        id: 'saturn-sejarah',
        expectedRoute: '/level/11-1-sejarah-garis-masa?origin=planets&world=saturn-sejarah',
      },
      {
        id: 'uranus-rbt',
        expectedRoute: '/level/12-1-rbt-bentuk-asas?origin=planets&world=uranus-rbt',
      },
      {
        id: 'neptune-psv',
        expectedRoute: '/level/13-1-psv-warna-imaginasi?origin=planets&world=neptune-psv',
      },
    ];

    outerTestCases.forEach(({ id, expectedRoute }) => {
      it(`launches Feature 1 mission for ${id} routing to ${expectedRoute}`, () => {
        pushMock.mockClear();
        render(<PlanetaryExplorer initialMode="planet-cartography" initialPlanetId={id as any} />);

        // HUD should be rendered for this planet
        expect(screen.getByTestId('planetary-hud-root')).toBeInTheDocument();

        // Launch Feature 1 mission
        const launchBtn = screen.getByRole('button', { name: /start mission/i });
        expect(launchBtn).toBeInTheDocument();
        fireEvent.click(launchBtn);

        expect(screen.getByTestId('cosmic-warp-overlay')).toBeInTheDocument();
        fireEvent.click(screen.getByTestId('warp-skip-button'));

        expect(pushMock).toHaveBeenCalledTimes(1);
        expect(pushMock).toHaveBeenCalledWith(expectedRoute);
      });
    });
  });

  describe('Feature 2 Launch & Bidirectional World Query Tracking (NAV-01, D-03, T-33-04)', () => {
    it('launches Feature 2 mission directly to Year 2 lesson with ?origin=planets&world=[planetId]', () => {
      pushMock.mockClear();
      render(
        <PlanetaryExplorer
          initialMode="planet-cartography"
          initialPlanetId="moon-bm"
        />
      );

      // Select Feature 2 (imbrium-basin)
      const moon = PLANET_WORLDS.find((p) => p.id === 'moon-bm')!;
      const feat2 = moon.features[1];
      const feat2Btn = screen.getByTestId(`feature-button-${feat2.id}`);
      fireEvent.click(feat2Btn);

      const launchBtn = screen.getByRole('button', { name: /start mission/i });
      expect(launchBtn).toBeInTheDocument();
      fireEvent.click(launchBtn);

      expect(screen.getByTestId('cosmic-warp-overlay')).toBeInTheDocument();
      fireEvent.click(screen.getByTestId('warp-skip-button'));

      expect(pushMock).toHaveBeenCalledTimes(1);
      expect(pushMock).toHaveBeenCalledWith(
        '/level/6-2-tatabahasa-kata-adjektif?origin=planets&world=moon-bm'
      );
    });

    it('initializes directly in planet-cartography mode on Bulan when mounted with ?world=moon-bm in search params', () => {
      const originalLocation = window.location;
      try {
        const mockLocation = new URL('https://example.com/planets?world=moon-bm');
        Object.defineProperty(window, 'location', {
          writable: true,
          value: mockLocation,
        });

        render(<PlanetaryExplorer />);

        // Should be in planet-cartography mode directly
        expect(screen.getByTestId('planetary-hud-root')).toBeInTheDocument();
        const moonPill = screen.getByTestId('planet-pill-moon-bm');
        expect(moonPill).toHaveAttribute('aria-pressed', 'true');
      } finally {
        Object.defineProperty(window, 'location', {
          writable: true,
          value: originalLocation,
        });
      }
    });

    it('gracefully falls back to Solar System overview when mounted with an unrecognized world slug (T-33-04)', () => {
      const originalLocation = window.location;
      try {
        const mockLocation = new URL('https://example.com/planets?world=non-existent-world-xyz');
        Object.defineProperty(window, 'location', {
          writable: true,
          value: mockLocation,
        });

        render(<PlanetaryExplorer />);

        // Should remain in solar-system overview mode
        expect(screen.queryByTestId('planetary-hud-root')).not.toBeInTheDocument();
        expect(screen.getByTestId('planet-selector-bar')).toBeInTheDocument();
        expect(screen.getByRole('heading', { name: /solar system explorer/i })).toBeInTheDocument();
      } finally {
        Object.defineProperty(window, 'location', {
          writable: true,
          value: originalLocation,
        });
      }
    });

    it('launches Feature 3 mission with CosmicWarpOverlay departure flight routing to Year 3 lesson', () => {
      pushMock.mockClear();
      render(
        <PlanetaryExplorer
          initialMode="planet-cartography"
          initialPlanetId="mars-english"
        />
      );

      // Select Feature 3 (syrtis-major)
      const mars = PLANET_WORLDS.find((p) => p.id === 'mars-english')!;
      const feat3 = mars.features[2];
      const feat3Btn = screen.getByTestId(`feature-button-${feat3.id}`);
      fireEvent.click(feat3Btn);

      const launchBtn = screen.getByRole('button', { name: /start mission/i });
      expect(launchBtn).toBeInTheDocument();
      fireEvent.click(launchBtn);

      const warpOverlay = screen.getByTestId('cosmic-warp-overlay');
      expect(warpOverlay).toBeInTheDocument();
      expect(warpOverlay).toHaveAttribute('data-direction', 'departure');

      fireEvent.click(screen.getByTestId('warp-skip-button'));

      expect(pushMock).toHaveBeenCalledTimes(1);
      expect(pushMock).toHaveBeenCalledWith(
        '/level/7-3-creative-writing-past-events?origin=planets&world=mars-english'
      );
    });

    it('triggers CosmicWarpOverlay arrival flight when mounted with ?origin=planets&world=moon-bm&warp=arrival', () => {
      const originalLocation = window.location;
      try {
        const mockLocation = new URL('https://example.com/planets?origin=planets&world=moon-bm&warp=arrival');
        Object.defineProperty(window, 'location', {
          writable: true,
          value: mockLocation,
        });

        render(<PlanetaryExplorer />);

        const warpOverlay = screen.getByTestId('cosmic-warp-overlay');
        expect(warpOverlay).toBeInTheDocument();
        expect(warpOverlay).toHaveAttribute('data-direction', 'arrival');
        expect(warpOverlay).toHaveAttribute('data-destination', 'Moon');

        // Skip/complete arrival warp
        fireEvent.click(screen.getByTestId('warp-skip-button'));
        expect(screen.queryByTestId('cosmic-warp-overlay')).toBeNull();
      } finally {
        Object.defineProperty(window, 'location', {
          writable: true,
          value: originalLocation,
        });
      }
    });
  });
});

describe('Standalone /planets Page Route (D-04, THREE-04)', () => {
  it('exports valid metadata for static export indexing', () => {
    expect(metadata).toBeDefined();
    expect(metadata.title).toEqual({ absolute: 'Solar System Explorer | Sekolah Prompt-Fu' });
    expect(metadata.description).toContain('Explore planetary worlds');
    expect(metadata.alternates?.canonical).toBe('/planets');
  });

  it('renders fullscreen main wrapper containing PlanetaryExplorer', () => {
    const { container } = render(<PlanetsPage />);
    const main = container.querySelector('main');
    expect(main).toBeInTheDocument();
    expect(main?.className).toContain('w-full h-full overflow-hidden bg-slate-950');
    expect(screen.getByTestId('planetary-explorer-root')).toBeInTheDocument();
  });
});
