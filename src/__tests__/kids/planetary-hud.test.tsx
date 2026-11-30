import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import enMessages from '@/../messages/en.json';
import msMessages from '@/../messages/ms.json';
import { PLANET_WORLDS, resolveMissionRoute, type Planet, type PlanetFeature } from '@/lib/kids/planets';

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

import { PlanetaryHud } from '@/components/kids/planets/planetary-hud';

describe('PlanetaryHud Component (THREE-03)', () => {
  const planet: Planet = PLANET_WORLDS.find((p) => p.id === 'mars-english') || PLANET_WORLDS[0];
  const activeFeature: PlanetFeature = planet.features[0];

  beforeEach(() => {
    intlState.locale = 'en';
  });

  afterEach(() => {
    cleanup();
    vi.clearAllMocks();
  });

  it('renders Return to Orbit button and triggers onBackToOrbit when clicked', () => {
    const handleBack = vi.fn();
    const handleSelect = vi.fn();
    const handleLaunch = vi.fn();

    render(
      <PlanetaryHud
        planet={planet}
        activeFeature={activeFeature}
        onSelectFeature={handleSelect}
        onBackToOrbit={handleBack}
        onLaunchMission={handleLaunch}
      />
    );

    const backButton = screen.getByRole('button', { name: /return to orbit/i });
    expect(backButton).toBeInTheDocument();

    fireEvent.click(backButton);
    expect(handleBack).toHaveBeenCalledTimes(1);
  });

  it('renders all 7 feature buttons with correct Tahun badges and names', () => {
    const handleBack = vi.fn();
    const handleSelect = vi.fn();
    const handleLaunch = vi.fn();

    render(
      <PlanetaryHud
        planet={planet}
        activeFeature={activeFeature}
        onSelectFeature={handleSelect}
        onBackToOrbit={handleBack}
        onLaunchMission={handleLaunch}
      />
    );

    expect(planet.features).toHaveLength(7);

    // Each feature button should be rendered
    planet.features.forEach((feat) => {
      const btn = screen.getByTestId(`feature-button-${feat.id}`);
      expect(btn).toBeInTheDocument();
      expect(btn).toHaveTextContent(feat.name);

      if (feat.isFinalBoss) {
        expect(btn).toHaveTextContent('Capstone Boss');
      } else {
        expect(btn).toHaveTextContent(`Tahun ${feat.year}`);
      }
    });
  });

  it('triggers onSelectFeature with the expected feature object and index when clicked', () => {
    const handleBack = vi.fn();
    const handleSelect = vi.fn();
    const handleLaunch = vi.fn();

    render(
      <PlanetaryHud
        planet={planet}
        activeFeature={activeFeature}
        onSelectFeature={handleSelect}
        onBackToOrbit={handleBack}
        onLaunchMission={handleLaunch}
      />
    );

    // Click feature 3
    const targetIdx = 2;
    const targetFeat = planet.features[targetIdx];
    const btn = screen.getByTestId(`feature-button-${targetFeat.id}`);

    fireEvent.click(btn);
    expect(handleSelect).toHaveBeenCalledTimes(1);
    expect(handleSelect).toHaveBeenCalledWith(targetFeat, targetIdx);
  });

  it('displays authentic coordinates and elevation in the telemetry card', () => {
    const handleBack = vi.fn();
    const handleSelect = vi.fn();
    const handleLaunch = vi.fn();

    render(
      <PlanetaryHud
        planet={planet}
        activeFeature={activeFeature}
        onSelectFeature={handleSelect}
        onBackToOrbit={handleBack}
        onLaunchMission={handleLaunch}
      />
    );

    const telemetryCard = screen.getByTestId('telemetry-card');
    expect(telemetryCard).toBeInTheDocument();

    // Check coordinates and elevation
    const expectedCoords = `${activeFeature.coordinates.lat}°N, ${activeFeature.coordinates.lon}°E`;
    expect(telemetryCard).toHaveTextContent(expectedCoords);
    expect(telemetryCard).toHaveTextContent(activeFeature.coordinates.elevation || '—');
    expect(telemetryCard).toHaveTextContent(activeFeature.description);
    expect(telemetryCard).toHaveTextContent(activeFeature.badge);
  });

  it('triggers onLaunchMission when clicking Start Mission', () => {
    const handleBack = vi.fn();
    const handleSelect = vi.fn();
    const handleLaunch = vi.fn();

    render(
      <PlanetaryHud
        planet={planet}
        activeFeature={activeFeature}
        onSelectFeature={handleSelect}
        onBackToOrbit={handleBack}
        onLaunchMission={handleLaunch}
      />
    );

    const launchButton = screen.getByRole('button', { name: /start mission/i });
    expect(launchButton).toBeInTheDocument();

    fireEvent.click(launchButton);
    expect(handleLaunch).toHaveBeenCalledTimes(1);
    expect(handleLaunch).toHaveBeenCalledWith(activeFeature);
  });

  it('renders bilingual content in Bahasa Melayu under ms locale', () => {
    intlState.locale = 'ms';

    const handleBack = vi.fn();
    const handleSelect = vi.fn();
    const handleLaunch = vi.fn();

    render(
      <PlanetaryHud
        planet={planet}
        activeFeature={activeFeature}
        onSelectFeature={handleSelect}
        onBackToOrbit={handleBack}
        onLaunchMission={handleLaunch}
      />
    );

    // Malay header and back button
    expect(screen.getByRole('button', { name: /kembali ke orbit/i })).toBeInTheDocument();
    const celestialElements = screen.getAllByText(new RegExp(`${planet.celestialBodyMs}`, 'i'));
    expect(celestialElements.length).toBeGreaterThanOrEqual(1);

    // Malay feature name and badge in telemetry card
    const telemetryCard = screen.getByTestId('telemetry-card');
    expect(telemetryCard).toHaveTextContent(activeFeature.nameMs);
    expect(telemetryCard).toHaveTextContent(activeFeature.badgeMs);

    // Capstone boss feature button displays 'Cabaran Unggul'
    const finalBoss = planet.features.find((f) => f.isFinalBoss);
    if (finalBoss) {
      const bossBtn = screen.getByTestId(`feature-button-${finalBoss.id}`);
      expect(bossBtn).toHaveTextContent('Cabaran Unggul');
    }

    // Malay Start Mission button
    expect(screen.getByRole('button', { name: /mula misi/i })).toBeInTheDocument();
  });

  it('renders active Start Mission button with Year 2 badge for Bulan Feature 2 (The Imbrium Basin)', () => {
    const moon = PLANET_WORLDS.find((p) => p.id === 'moon-bm')!;
    expect(moon).toBeDefined();
    const feature2 = moon.features[1]; // The Imbrium Basin
    expect(feature2.id).toBe('imbrium-basin');
    expect(feature2.hasMission).toBe(true);
    expect(feature2.missionSlug).toBe('6-2-tatabahasa-kata-adjektif');
    expect(resolveMissionRoute(moon.id, feature2)).toBe('/level/6-2-tatabahasa-kata-adjektif');

    const handleLaunch = vi.fn();

    const { rerender } = render(
      <PlanetaryHud
        planet={moon}
        activeFeature={feature2}
        onSelectFeature={() => {}}
        onBackToOrbit={() => {}}
        onLaunchMission={handleLaunch}
      />
    );

    const launchButton = screen.getByRole('button', { name: /start mission/i });
    expect(launchButton).toBeInTheDocument();
    expect(screen.getByTestId('year-2-badge')).toHaveTextContent('Year 2');

    fireEvent.click(launchButton);
    expect(handleLaunch).toHaveBeenCalledTimes(1);
    expect(handleLaunch).toHaveBeenCalledWith(feature2);

    // Test in Bahasa Melayu
    intlState.locale = 'ms';
    rerender(
      <PlanetaryHud
        planet={moon}
        activeFeature={feature2}
        onSelectFeature={() => {}}
        onBackToOrbit={() => {}}
        onLaunchMission={handleLaunch}
      />
    );

    expect(screen.getByRole('button', { name: /mula misi/i })).toBeInTheDocument();
    expect(screen.getByTestId('year-2-badge')).toHaveTextContent('Tahun 2');
  });

  it('renders localized empty-state guidance when planet has zero regions (E3 empty)', () => {
    const emptyPlanet: Planet = {
      ...planet,
      features: [],
    };
    const handleBack = vi.fn();
    const handleSelect = vi.fn();
    const handleLaunch = vi.fn();

    const { rerender } = render(
      <PlanetaryHud
        planet={emptyPlanet}
        activeFeature={undefined}
        onSelectFeature={handleSelect}
        onBackToOrbit={handleBack}
        onLaunchMission={handleLaunch}
      />
    );

    expect(screen.getByTestId('empty-regions-notice')).toHaveTextContent('No regions here yet');
    expect(screen.getByTestId('empty-regions-notice')).toHaveTextContent('Choose another planet to see its regions.');
    expect(screen.getByTestId('empty-feature-card')).toHaveTextContent('No regions here yet');

    // In Malay
    intlState.locale = 'ms';
    rerender(
      <PlanetaryHud
        planet={emptyPlanet}
        activeFeature={undefined}
        onSelectFeature={handleSelect}
        onBackToOrbit={handleBack}
        onLaunchMission={handleLaunch}
      />
    );

    expect(screen.getByTestId('empty-regions-notice')).toHaveTextContent('Belum ada kawasan di sini');
    expect(screen.getByTestId('empty-regions-notice')).toHaveTextContent('Pilih planet lain untuk melihat kawasannya.');
  });

  it('renders localized no-mission reason and prevents mission activation when feature has no mission (E3 partial)', () => {
    const partialFeature: PlanetFeature = {
      ...activeFeature,
      hasMission: false,
    };
    const handleBack = vi.fn();
    const handleSelect = vi.fn();
    const handleLaunch = vi.fn();

    const { rerender } = render(
      <PlanetaryHud
        planet={planet}
        activeFeature={partialFeature}
        onSelectFeature={handleSelect}
        onBackToOrbit={handleBack}
        onLaunchMission={handleLaunch}
      />
    );

    // Launch button is absent, explanatory reason is displayed
    expect(screen.queryByRole('button', { name: /start mission/i })).not.toBeInTheDocument();
    const reasonNotice = screen.getByTestId('no-mission-reason');
    expect(reasonNotice).toHaveTextContent('No mission available for this region yet.');
    expect(handleLaunch).not.toHaveBeenCalled();

    // In Malay
    intlState.locale = 'ms';
    rerender(
      <PlanetaryHud
        planet={planet}
        activeFeature={partialFeature}
        onSelectFeature={handleSelect}
        onBackToOrbit={handleBack}
        onLaunchMission={handleLaunch}
      />
    );

    expect(screen.queryByRole('button', { name: /mula misi/i })).not.toBeInTheDocument();
    expect(screen.getByTestId('no-mission-reason')).toHaveTextContent('Belum ada misi untuk kawasan ini.');
  });

  it('renders Coming Soon card for outer worlds with zero features', () => {
    const jupiter = PLANET_WORLDS.find((w) => w.id === 'jupiter-sains')!;
    expect(jupiter).toBeDefined();

    const emptyOuterPlanet: Planet = {
      ...jupiter,
      features: [],
    };

    render(
      <PlanetaryHud
        planet={emptyOuterPlanet}
        onSelectFeature={() => {}}
        onBackToOrbit={() => {}}
        onLaunchMission={() => {}}
      />
    );

    const comingSoonCard = screen.getByTestId('coming-soon-card');
    expect(comingSoonCard).toBeInTheDocument();
    expect(screen.getByText(/Coming Soon/i)).toBeInTheDocument();
    expect(screen.getByText(/future updates/i)).toBeInTheDocument();
  });

  describe('Outer Planet Telemetry & Mission Availability (GEO-01, GEO-02)', () => {
    const jupiter = PLANET_WORLDS.find((w) => w.id === 'jupiter-sains')!;

    it('renders 7 province buttons and active telemetry card without Coming Soon fallback', () => {
      expect(jupiter).toBeDefined();
      expect(jupiter.features).toHaveLength(7);

      const activeFeat = jupiter.features[0];
      const handleSelect = vi.fn();
      const handleBack = vi.fn();
      const handleLaunch = vi.fn();

      render(
        <PlanetaryHud
          planet={jupiter}
          activeFeature={activeFeat}
          onSelectFeature={handleSelect}
          onBackToOrbit={handleBack}
          onLaunchMission={handleLaunch}
        />
      );

      // Coming soon card is NOT rendered
      expect(screen.queryByTestId('coming-soon-card')).not.toBeInTheDocument();

      // All 7 province buttons rendered in the sidebar
      jupiter.features.forEach((feat) => {
        const btn = screen.getByTestId(`feature-button-${feat.id}`);
        expect(btn).toBeInTheDocument();
        expect(btn).toHaveTextContent(feat.name);
      });

      // Telemetry card renders active feature coordinates & profile
      const telemetryCard = screen.getByTestId('telemetry-card');
      expect(telemetryCard).toBeInTheDocument();
      expect(telemetryCard).toHaveTextContent(activeFeat.name);
      expect(telemetryCard).toHaveTextContent(activeFeat.badge);
    });

    it('renders Start Mission button for Feature 1 (hasMission: true) and triggers onLaunchMission across all outer planets', () => {
      const outerPlanetIds = ['jupiter-sains', 'saturn-sejarah', 'uranus-rbt', 'neptune-psv'] as const;

      outerPlanetIds.forEach((pId) => {
        cleanup();
        const outerPlanet = PLANET_WORLDS.find((w) => w.id === pId)!;
        expect(outerPlanet).toBeDefined();
        const activeFeat = outerPlanet.features[0];
        expect(activeFeat.hasMission).toBe(true);

        const handleLaunch = vi.fn();

        render(
          <PlanetaryHud
            planet={outerPlanet}
            activeFeature={activeFeat}
            onSelectFeature={() => {}}
            onBackToOrbit={() => {}}
            onLaunchMission={handleLaunch}
          />
        );

        const launchButton = screen.getByRole('button', { name: /start mission/i });
        expect(launchButton).toBeInTheDocument();
        expect(screen.queryByTestId('no-mission-reason')).not.toBeInTheDocument();

        fireEvent.click(launchButton);
        expect(handleLaunch).toHaveBeenCalledTimes(1);
        expect(handleLaunch).toHaveBeenCalledWith(activeFeat);
      });
    });

    it('renders exploratory notice ("Belum ada misi untuk kawasan ini") for Feature 7 (Capstone Boss, hasMission: false) across all outer planets', () => {
      const outerPlanetIds = ['jupiter-sains', 'saturn-sejarah', 'uranus-rbt', 'neptune-psv'] as const;

      outerPlanetIds.forEach((pId) => {
        cleanup();
        intlState.locale = 'en';
        const outerPlanet = PLANET_WORLDS.find((w) => w.id === pId)!;
        const unmappedFeature = outerPlanet.features[6]; // Feature 7 (Capstone), hasMission: false
        expect(unmappedFeature.hasMission).toBe(false);

        const handleLaunch = vi.fn();

        const { rerender } = render(
          <PlanetaryHud
            planet={outerPlanet}
            activeFeature={unmappedFeature}
            onSelectFeature={() => {}}
            onBackToOrbit={() => {}}
            onLaunchMission={handleLaunch}
          />
        );

        // Start mission button absent, reason notice displayed in English
        expect(screen.queryByRole('button', { name: /start mission/i })).not.toBeInTheDocument();
        const reasonNotice = screen.getByTestId('no-mission-reason');
        expect(reasonNotice).toBeInTheDocument();
        expect(reasonNotice).toHaveTextContent('No mission available for this region yet.');

        // Check Bahasa Melayu localization
        intlState.locale = 'ms';
        rerender(
          <PlanetaryHud
            planet={outerPlanet}
            activeFeature={unmappedFeature}
            onSelectFeature={() => {}}
            onBackToOrbit={() => {}}
            onLaunchMission={handleLaunch}
          />
        );

        expect(screen.queryByRole('button', { name: /mula misi/i })).not.toBeInTheDocument();
        expect(screen.getByTestId('no-mission-reason')).toHaveTextContent('Belum ada misi untuk kawasan ini.');
      });
    });
  });

  describe('Full 8-Planet Feature 2 Mission Activation (NAV-01, D-02)', () => {
    const celestialBodies = [
      { id: 'moon-bm', slug: '6-2-tatabahasa-kata-adjektif', featureId: 'imbrium-basin' },
      { id: 'mars-english', slug: '7-2-creative-writing-routines', featureId: 'valles-marineris' },
      { id: 'venus-matematik', slug: '8-2-matematik-darab-bahagi', featureId: 'atalanta-planitia' },
      { id: 'mercury-moral', slug: '9-2-moral-keharmonian-keluarga', featureId: 'rembrandt-basin' },
      { id: 'jupiter-sains', slug: '10-2-sains-deria-tumbesaran', featureId: 'oval-ba' },
      { id: 'saturn-sejarah', slug: '11-2-sejarah-sekolah-komuniti', featureId: 'cassini-division' },
      { id: 'uranus-rbt', slug: '12-2-rbt-alatan-cantuman', featureId: 'northern-bright-cap' },
      { id: 'neptune-psv', slug: '13-2-psv-warna-sekunder-jalinan', featureId: 'small-dark-spot' },
    ] as const;

    it('configures hasMission: true and valid missionSlug on Feature 2 across all 8 celestial bodies', () => {
      celestialBodies.forEach(({ id, slug, featureId }) => {
        const body = PLANET_WORLDS.find((p) => p.id === id)!;
        expect(body).toBeDefined();
        const feat2 = body.features[1]; // Feature 2
        expect(feat2.id).toBe(featureId);
        expect(feat2.featureNumber).toBe(2);
        expect(feat2.year).toBe(2);
        expect(feat2.hasMission).toBe(true);
        expect(feat2.missionSlug).toBe(slug);
        expect(resolveMissionRoute(id, feat2)).toBe(`/level/${slug}`);
      });
    });

    it('renders active Start Mission button with distinct Year 2 badge for Feature 2 on all 8 celestial bodies', () => {
      celestialBodies.forEach(({ id }) => {
        cleanup();
        intlState.locale = 'en';
        const body = PLANET_WORLDS.find((p) => p.id === id)!;
        const feat2 = body.features[1];
        const handleLaunch = vi.fn();

        const { rerender } = render(
          <PlanetaryHud
            planet={body}
            activeFeature={feat2}
            onSelectFeature={() => {}}
            onBackToOrbit={() => {}}
            onLaunchMission={handleLaunch}
          />
        );

        const launchButton = screen.getByRole('button', { name: /start mission/i });
        expect(launchButton).toBeInTheDocument();
        const badge = screen.getByTestId('year-2-badge');
        expect(badge).toBeInTheDocument();
        expect(badge).toHaveTextContent('Year 2');

        fireEvent.click(launchButton);
        expect(handleLaunch).toHaveBeenCalledTimes(1);
        expect(handleLaunch).toHaveBeenCalledWith(feat2);

        // Malay localization
        intlState.locale = 'ms';
        rerender(
          <PlanetaryHud
            planet={body}
            activeFeature={feat2}
            onSelectFeature={() => {}}
            onBackToOrbit={() => {}}
            onLaunchMission={handleLaunch}
          />
        );

        expect(screen.getByRole('button', { name: /mula misi/i })).toBeInTheDocument();
        expect(screen.getByTestId('year-2-badge')).toHaveTextContent('Tahun 2');
      });
    });

    it('ensures Feature 7 (Capstone Boss) across all 8 celestial bodies strictly remains a placeholder with hasMission: false', () => {
      celestialBodies.forEach(({ id }) => {
        const body = PLANET_WORLDS.find((p) => p.id === id)!;
        expect(body.features).toHaveLength(7);

        // Feature 7 corresponds to index 6
        cleanup();
        intlState.locale = 'en';
        const capstoneFeat = body.features[6];
        expect(capstoneFeat.hasMission).toBe(false);

        render(
          <PlanetaryHud
            planet={body}
            activeFeature={capstoneFeat}
            onSelectFeature={() => {}}
            onBackToOrbit={() => {}}
            onLaunchMission={() => {}}
          />
        );

        expect(screen.queryByRole('button', { name: /start mission/i })).not.toBeInTheDocument();
        expect(screen.getByTestId('no-mission-reason')).toBeInTheDocument();
        expect(screen.getByTestId('no-mission-reason')).toHaveTextContent('No mission available for this region yet.');
      });
    });
  });

  describe('Full 8-Planet Feature 3 Mission Activation (NAV-01)', () => {
    const celestialBodies = [
      { id: 'moon-bm', slug: '6-3-tatabahasa-imbuhan-cerita', featureId: 'eastern-maria' },
      { id: 'mars-english', slug: '7-3-creative-writing-past-events', featureId: 'syrtis-major' },
      { id: 'venus-matematik', slug: '8-3-matematik-darab-bajet', featureId: 'aphrodite-terra' },
      { id: 'mercury-moral', slug: '9-3-moral-kerjasama-komuniti', featureId: 'beethoven-basin' },
      { id: 'jupiter-sains', slug: '10-3-sains-haiwan-gigi-tumbuhan', featureId: 'north-temperate-belt' },
      { id: 'saturn-sejarah', slug: '11-3-sejarah-kawasan-pemimpin', featureId: 'encke-gap-horizon' },
      { id: 'uranus-rbt', slug: '12-3-rbt-algoritma-litar-elektrik', featureId: 'retrograde-cloud-belt' },
      { id: 'neptune-psv', slug: '13-3-psv-media-campuran-corak', featureId: 'scooter-cirrus-clouds' },
    ] as const;

    it('configures hasMission: true and valid missionSlug on Feature 3 across all 8 celestial bodies', () => {
      celestialBodies.forEach(({ id, slug, featureId }) => {
        const body = PLANET_WORLDS.find((p) => p.id === id)!;
        expect(body).toBeDefined();
        const feat3 = body.features[2]; // Feature 3
        expect(feat3.id).toBe(featureId);
        expect(feat3.featureNumber).toBe(3);
        expect(feat3.year).toBe(3);
        expect(feat3.hasMission).toBe(true);
        expect(feat3.missionSlug).toBe(slug);
        expect(resolveMissionRoute(id, feat3)).toBe(`/level/${slug}`);
      });
    });

    it('renders active Start Mission button with distinct Year 3 badge (data-testid="year-3-badge") for Feature 3 on all 8 celestial bodies', () => {
      celestialBodies.forEach(({ id }) => {
        cleanup();
        intlState.locale = 'en';
        const body = PLANET_WORLDS.find((p) => p.id === id)!;
        const feat3 = body.features[2];
        const handleLaunch = vi.fn();

        const { rerender } = render(
          <PlanetaryHud
            planet={body}
            activeFeature={feat3}
            onSelectFeature={() => {}}
            onBackToOrbit={() => {}}
            onLaunchMission={handleLaunch}
          />
        );

        const launchButton = screen.getByRole('button', { name: /start mission/i });
        expect(launchButton).toBeInTheDocument();
        const badge = screen.getByTestId('year-3-badge');
        expect(badge).toBeInTheDocument();
        expect(badge).toHaveTextContent('Year 3');

        fireEvent.click(launchButton);
        expect(handleLaunch).toHaveBeenCalledTimes(1);
        expect(handleLaunch).toHaveBeenCalledWith(feat3);

        // Malay localization
        intlState.locale = 'ms';
        rerender(
          <PlanetaryHud
            planet={body}
            activeFeature={feat3}
            onSelectFeature={() => {}}
            onBackToOrbit={() => {}}
            onLaunchMission={handleLaunch}
          />
        );

        expect(screen.getByRole('button', { name: /mula misi/i })).toBeInTheDocument();
        expect(screen.getByTestId('year-3-badge')).toHaveTextContent('Tahun 3');
      });
    });
  });

  describe('Full 8-Planet Features 4, 5, 6 Mission Activation (CARTO-01, CARTO-02, CARTO-03)', () => {
    const celestialBodies = [
      { id: 'moon-bm' },
      { id: 'mars-english' },
      { id: 'venus-matematik' },
      { id: 'mercury-moral' },
      { id: 'jupiter-sains' },
      { id: 'saturn-sejarah' },
      { id: 'uranus-rbt' },
      { id: 'neptune-psv' },
    ] as const;

    it('configures hasMission: true and valid missionSlug on Features 4, 5, 6 across all 8 celestial bodies', () => {
      celestialBodies.forEach(({ id }) => {
        const body = PLANET_WORLDS.find((p) => p.id === id)!;
        [3, 4, 5].forEach((featIdx) => {
          const feat = body.features[featIdx];
          expect(feat.hasMission).toBe(true);
          expect(typeof feat.missionSlug).toBe('string');
          expect(feat.missionSlug?.length).toBeGreaterThan(0);
        });
      });
    });

    it('renders active Start Mission button with distinct Year 4, 5, 6 badges across all 8 celestial bodies', () => {
      celestialBodies.forEach(({ id }) => {
        const body = PLANET_WORLDS.find((p) => p.id === id)!;
        const yearConfigs = [
          { featIdx: 3, year: 4, badgeId: 'year-4-badge', textEn: 'Year 4', textMs: 'Tahun 4' },
          { featIdx: 4, year: 5, badgeId: 'year-5-badge', textEn: 'Year 5', textMs: 'Tahun 5' },
          { featIdx: 5, year: 6, badgeId: 'year-6-badge', textEn: 'Year 6', textMs: 'Tahun 6' },
        ];

        yearConfigs.forEach(({ featIdx, badgeId, textEn, textMs }) => {
          cleanup();
          intlState.locale = 'en';
          const feat = body.features[featIdx];
          const handleLaunch = vi.fn();

          const { rerender } = render(
            <PlanetaryHud
              planet={body}
              activeFeature={feat}
              onSelectFeature={() => {}}
              onBackToOrbit={() => {}}
              onLaunchMission={handleLaunch}
            />
          );

          const launchButton = screen.getByRole('button', { name: /start mission/i });
          expect(launchButton).toBeInTheDocument();
          const badge = screen.getByTestId(badgeId);
          expect(badge).toBeInTheDocument();
          expect(badge).toHaveTextContent(textEn);

          fireEvent.click(launchButton);
          expect(handleLaunch).toHaveBeenCalledTimes(1);
          expect(handleLaunch).toHaveBeenCalledWith(feat);

          intlState.locale = 'ms';
          rerender(
            <PlanetaryHud
              planet={body}
              activeFeature={feat}
              onSelectFeature={() => {}}
              onBackToOrbit={() => {}}
              onLaunchMission={handleLaunch}
            />
          );

          expect(screen.getByRole('button', { name: /mula misi/i })).toBeInTheDocument();
          expect(screen.getByTestId(badgeId)).toHaveTextContent(textMs);
        });
      });
    });
  });
});
