"use client";

import { useState, useMemo } from "react";
import { useLocale } from "next-intl";
import { Volume2, VolumeX } from "lucide-react";
import { cn } from "@/lib/utils";
import { useSpeech } from "@/components/kids/providers/speech-context";
import { extractTextContent } from "@/lib/kids/speech";
import { PixelRobot } from "./pixel-art";

type PeromfuMood = "happy" | "thinking" | "excited" | "confused" | "celebrating";

interface StoryPanel {
  character?: "peromfu" | "none";
  mood?: PeromfuMood;
  text: string;
  highlight?: boolean;
}

interface StorySceneProps {
  panels: StoryPanel[];
  className?: string;
}

export function StoryScene({ panels, className }: StorySceneProps) {
  const [currentPanel, setCurrentPanel] = useState(0);
  const panel = panels[currentPanel];
  const isFirst = currentPanel === 0;
  const isLast = currentPanel === panels.length - 1;

  return (
    <div className={cn("my-6 pixel-panel overflow-hidden", className)}>
      {/* Story panel */}
      <div className="p-4 min-h-[180px] flex items-center">
        <div className="flex items-start gap-4 w-full">
          {panel.character === "peromfu" && (
            <div className="shrink-0">
              <PixelRobot className="w-12 h-16" mood={panel.mood} />
            </div>
          )}
          <div 
            className={cn(
              "flex-1 p-4 bg-white/80 border-2 border-[#D97706]",
              panel.highlight && "bg-[#FEF3C7]"
            )}
            style={{ clipPath: "polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px)" }}
          >
            <p className="text-xl leading-relaxed m-0 text-[#2C1810]">{panel.text}</p>
          </div>
        </div>
      </div>

      {/* Navigation - pixel style */}
      {panels.length > 1 && (
        <div className="flex items-center justify-between px-4 py-2 bg-[#4A3728] border-t-2 border-[#8B4513]">
          <button
            onClick={() => setCurrentPanel((p) => p - 1)}
            disabled={isFirst}
            className={cn("pixel-btn px-3 py-1 text-xs", isFirst && "opacity-40")}
          >
            Back
          </button>

          {/* Progress dots - pixel style */}
          <div className="flex items-center gap-1.5">
            {panels.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPanel(i)}
                className={cn(
                  "w-3 h-3 border-2",
                  i === currentPanel 
                    ? "bg-[#22C55E] border-[#16A34A]" 
                    : "bg-[#4A3728] border-[#8B4513] hover:bg-[#5D4037]"
                )}
                style={{ clipPath: "polygon(2px 0, calc(100% - 2px) 0, 100% 2px, 100% calc(100% - 2px), calc(100% - 2px) 100%, 2px 100%, 0 calc(100% - 2px), 0 2px)" }}
              />
            ))}
          </div>

          <button
            onClick={() => setCurrentPanel((p) => p + 1)}
            disabled={isLast}
            className={cn("pixel-btn pixel-btn-green px-3 py-1 text-xs", isLast && "opacity-40")}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}

interface SinglePanelProps {
  character?: "peromfu" | "none";
  mood?: PeromfuMood;
  children: React.ReactNode;
  highlight?: boolean;
}

export function Panel({ character = "peromfu", mood = "happy", children, highlight }: SinglePanelProps) {
  const speech = useSpeech();
  const locale = useLocale();

  const cleanText = useMemo(() => extractTextContent(children), [children]);
  const isNarrating = speech.isSpeaking && speech.currentText === cleanText;

  const handleToggle = () => {
    if (isNarrating) {
      speech.stop();
    } else {
      speech.speak(cleanText);
    }
  };

  const label = isNarrating
    ? (locale === "ms" ? "Berhenti" : "Stop")
    : (locale === "ms" ? "Dengar arahan" : "Listen to instructions");

  return (
    <div className="my-6 pixel-panel">
      <div className="p-4">
        <div className="flex items-start gap-4">
          {character === "peromfu" && (
            <div className="shrink-0 flex flex-col items-center gap-2">
              <div className={cn("relative", isNarrating && "animate-pulse ring-4 ring-yellow-400/80 rounded-lg")}>
                <PixelRobot className="w-12 h-16" mood={mood} />
                {isNarrating && (
                  <span
                    data-testid="panel-sound-wave"
                    className="absolute -inset-1 rounded-lg border-2 border-yellow-400/60 animate-ping pointer-events-none"
                    aria-hidden="true"
                  />
                )}
              </div>
              <button
                type="button"
                onClick={handleToggle}
                aria-label={label}
                title={label}
                data-testid="panel-speaker-btn"
                className={cn(
                  "min-w-[44px] min-h-[44px] p-2 flex items-center justify-center rounded-lg border-2 transition-colors pixel-border-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                  isNarrating
                    ? "bg-red-500 border-red-700 text-white hover:bg-red-600"
                    : "bg-[#FEF3C7] hover:bg-[#FDE68A] border-[#D97706] text-[#8B4513]"
                )}
              >
                {isNarrating ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
              </button>
            </div>
          )}
          <div 
            className={cn(
              "flex-1 p-4 bg-white/80 border-2 border-[#D97706]",
              highlight && "bg-[#FEF3C7]"
            )}
            style={{ clipPath: "polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px), calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px)" }}
          >
            <div className="flex items-start justify-between gap-3">
              <div
                className={cn(
                  "text-xl leading-relaxed text-[#2C1810] flex-1 transition-colors duration-300",
                  isNarrating && speech.isVisualOnly && "bg-yellow-200/80 rounded px-1.5 py-0.5 animate-pulse"
                )}
              >
                {children}
              </div>
              {character !== "peromfu" && (
                <button
                  type="button"
                  onClick={handleToggle}
                  aria-label={label}
                  title={label}
                  data-testid="panel-speaker-btn"
                  className={cn(
                    "shrink-0 min-w-[44px] min-h-[44px] p-2 flex items-center justify-center rounded-lg border-2 transition-colors pixel-border-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                    isNarrating
                      ? "bg-red-500 border-red-700 text-white hover:bg-red-600"
                      : "bg-[#FEF3C7] hover:bg-[#FDE68A] border-[#D97706] text-[#8B4513]"
                  )}
                >
                  {isNarrating ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
