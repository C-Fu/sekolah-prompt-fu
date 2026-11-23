"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { completeLevel, getLevelProgress } from "@/lib/kids/progress";
import { getAdjacentLevels, getLevelBySlug } from "@/lib/kids/levels";
import { analyticsKids } from "@/lib/analytics";
import { PixelRobot, PixelStar, PixelRocket } from "./pixel-art";
import { RocketLaunchOverlay } from "./rocket-launch-overlay";
import { useLessonOrigin } from "@/components/kids/providers/lesson-origin-context";
import { buildLessonUrl } from "@/lib/kids/lesson-origin";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

interface LevelCompleteProps {
  levelSlug: string;
  stars?: number;
  message?: string;
}

export function LevelComplete({ 
  levelSlug, 
  stars = 3,
  message = "You did it!"
}: LevelCompleteProps) {
  const t = useTranslations("kids");
  const prefersReducedMotion = useReducedMotion();
  const [showConfetti, setShowConfetti] = useState(false);
  const [savedStars, setSavedStars] = useState(0);
  const [isRocketModalOpen, setIsRocketModalOpen] = useState(false);
  const { next } = getAdjacentLevels(levelSlug);
  const { origin, returnRoute, hubLabelKey } = useLessonOrigin();
  const hubName = t(hubLabelKey);
  const resolvedReturn = t("levelComplete.returnToHub", { hub: hubName });
  const returnLabel = resolvedReturn === "levelComplete.returnToHub"
    ? t("levelComplete.backToMap")
    : resolvedReturn;

  // Append warp=arrival when returning to cartography from planets origin per NAV-02
  const formattedReturnRoute =
    origin === "planets"
      ? `${returnRoute}${returnRoute.includes("?") ? "&" : "?"}warp=arrival`
      : returnRoute;

  const isGraduationCapstone = levelSlug === "5-4-graduation-day";

  useEffect(() => {
    const existingProgress = getLevelProgress(levelSlug);
    const existingStars = existingProgress?.stars || 0;
    
    if (stars > existingStars) {
      completeLevel(levelSlug, stars);
      setShowConfetti(true);
      
      // Track level completion
      const level = getLevelBySlug(levelSlug);
      if (level) {
        analyticsKids.completeLevel(levelSlug, level.world, stars);
      }
    }
    
    setSavedStars(Math.max(stars, existingStars));
    
    const timer = setTimeout(() => setShowConfetti(false), 3000);
    return () => clearTimeout(timer);
  }, [levelSlug, stars]);

  return (
    <div className="my-8 relative">
      {/* Pixel confetti effect - suppressed under reduced motion */}
      {showConfetti && !prefersReducedMotion && (
        <div data-testid="level-complete-confetti" className="absolute inset-0 pointer-events-none overflow-hidden">
          {Array.from({ length: 15 }).map((_, i) => (
            <div
              key={i}
              className="absolute animate-bounce motion-reduce:hidden"
              style={{
                left: `${10 + (i * 6)}%`,
                top: `${10 + (i % 4) * 15}%`,
                animationDelay: `${i * 0.1}s`,
                animationDuration: `${0.5 + (i % 3) * 0.2}s`,
              }}
            >
              <PixelStar filled className="w-6 h-6" />
            </div>
          ))}
        </div>
      )}

      <div className="pixel-panel pixel-panel-green overflow-hidden">
        {/* Header */}
        <div className="p-6 text-center">
          <div className="flex justify-center mb-4">
            {isGraduationCapstone ? (
              <PixelRocket className="w-20 h-28 animate-bounce-slow" thrusting={true} />
            ) : (
              <PixelRobot className="w-16 h-20 animate-bounce-slow" />
            )}
          </div>
          
          <h2 className="text-4xl font-bold mb-3 text-[#2C1810] pixel-text-shadow">
            {isGraduationCapstone ? t("levelComplete.graduationTitle") : t("levelComplete.title")}
          </h2>
          <p className="text-xl text-[#5D4037] m-0 max-w-lg mx-auto">
            {isGraduationCapstone ? t("levelComplete.graduationMessage") : message}
          </p>
        </div>

        {/* Pixel Stars */}
        <div className="flex justify-center gap-3 pb-6">
          {[1, 2, 3].map((star) => (
            <div
              key={star}
              className={cn(
                "transition-all duration-500",
                star <= savedStars ? "scale-100" : "scale-75 opacity-30"
              )}
              style={{ animationDelay: `${star * 0.2}s` }}
            >
              <PixelStar filled={star <= savedStars} className="w-10 h-10" />
            </div>
          ))}
        </div>

        {/* Actions - pixel style */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center p-4 bg-[#4A3728] border-t-4 border-[#8B4513]">
          {isGraduationCapstone ? (
            <button
              type="button"
              onClick={() => setIsRocketModalOpen(true)}
              className="pixel-btn pixel-btn-green px-8 py-3 text-xl text-center"
            >
              <span className="flex items-center justify-center gap-3">
                <PixelRocket className="w-6 h-8 -my-1" thrusting={true} />
                {t("rocketLaunch.launchButton")}
              </span>
            </button>
          ) : next ? (
            <Link 
              href={buildLessonUrl(next.slug, origin)}
              className="pixel-btn pixel-btn-green px-8 py-3 text-xl text-center"
            >
              <span className="flex items-center justify-center gap-2">
                {t("levelComplete.nextLevel")}
                <PixelArrowRight />
              </span>
            </Link>
          ) : (
            <Link 
              href={formattedReturnRoute}
              className="pixel-btn pixel-btn-green px-8 py-3 text-xl text-center"
            >
              {returnLabel}
            </Link>
          )}
          
          <Link 
            href={formattedReturnRoute}
            className="pixel-btn pixel-btn-amber px-8 py-3 text-xl text-center"
          >
            <span className="flex items-center justify-center gap-2">
              <PixelMapIcon />
              {returnLabel}
            </span>
          </Link>
        </div>
      </div>

      {/* Graduation Rocket Launch Countdown Overlay */}
      {isGraduationCapstone && (
        <RocketLaunchOverlay
          isOpen={isRocketModalOpen}
          onClose={() => setIsRocketModalOpen(false)}
          destination="/planets"
        />
      )}
    </div>
  );
}

function PixelArrowRight() {
  return (
    <svg viewBox="0 0 12 12" className="w-4 h-4" style={{ imageRendering: "pixelated" }}>
      <rect x="2" y="5" width="6" height="2" fill="currentColor" />
      <rect x="8" y="5" width="2" height="2" fill="currentColor" />
      <rect x="6" y="3" width="2" height="2" fill="currentColor" />
      <rect x="6" y="7" width="2" height="2" fill="currentColor" />
    </svg>
  );
}

function PixelMapIcon() {
  return (
    <svg viewBox="0 0 16 16" className="w-4 h-4" style={{ imageRendering: "pixelated" }}>
      {/* Pin head - circle */}
      <rect x="5" y="1" width="6" height="2" fill="currentColor" />
      <rect x="4" y="2" width="8" height="2" fill="currentColor" />
      <rect x="3" y="3" width="10" height="4" fill="currentColor" />
      <rect x="4" y="7" width="8" height="2" fill="currentColor" />
      <rect x="5" y="9" width="6" height="2" fill="currentColor" />
      {/* Pin point */}
      <rect x="6" y="11" width="4" height="2" fill="currentColor" />
      <rect x="7" y="13" width="2" height="2" fill="currentColor" />
      {/* Inner highlight */}
      <rect x="5" y="4" width="2" height="2" fill="rgba(255,255,255,0.4)" />
    </svg>
  );
}
