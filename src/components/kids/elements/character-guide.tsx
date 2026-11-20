"use client";

import { useMemo } from "react";
import { useLocale } from "next-intl";
import { Volume2, VolumeX } from "lucide-react";
import { cn } from "@/lib/utils";
import { useSpeech } from "@/components/kids/providers/speech-context";
import { extractTextContent } from "@/lib/kids/speech";

type PeromfuMood = "happy" | "thinking" | "excited" | "confused" | "celebrating";

interface PeromfuCharacterProps {
  mood?: PeromfuMood;
  size?: "sm" | "md" | "lg";
  className?: string;
  animate?: boolean;
  isSpeaking?: boolean;
}

const moodEmojis: Record<PeromfuMood, string> = {
  happy: "😊",
  thinking: "🤔",
  excited: "🤩",
  confused: "😵‍💫",
  celebrating: "🎉",
};

const sizeClasses = {
  sm: "w-12 h-12 text-2xl",
  md: "w-20 h-20 text-4xl",
  lg: "w-28 h-28 text-5xl",
};

export function PeromfuCharacter({ 
  mood = "happy", 
  size = "md",
  className,
  animate = true,
  isSpeaking = false,
}: PeromfuCharacterProps) {
  return (
    <div 
      className={cn(
        "relative flex items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-purple-500/20 border-4 border-primary/30",
        sizeClasses[size],
        animate && "animate-float",
        isSpeaking && "ring-4 ring-yellow-400 ring-offset-2 animate-pulse shadow-[0_0_20px_rgba(250,204,21,0.6)]",
        className
      )}
    >
      {isSpeaking && (
        <span
          data-testid="peromfu-sound-wave"
          className="absolute -inset-2 rounded-full border-2 border-yellow-400/60 animate-ping pointer-events-none"
          aria-hidden="true"
        />
      )}
      {/* Robot face */}
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="relative">
          🤖
          {/* Mood indicator */}
          <span className="absolute -bottom-1 -right-1 text-lg">
            {moodEmojis[mood]}
          </span>
        </span>
      </div>
    </div>
  );
}

interface SpeechBubbleProps {
  children: React.ReactNode;
  direction?: "left" | "right" | "bottom";
  className?: string;
}

export function SpeechBubble({ 
  children, 
  direction = "right",
  className 
}: SpeechBubbleProps) {
  return (
    <div 
      className={cn(
        "relative p-4 bg-white dark:bg-card rounded-2xl shadow-lg border-2 border-primary/20",
        className
      )}
    >
      {children}
      {/* Speech bubble tail */}
      <div 
        className={cn(
          "absolute w-4 h-4 bg-white dark:bg-card border-2 border-primary/20 rotate-45",
          direction === "left" && "-left-2 top-1/2 -translate-y-1/2 border-r-0 border-t-0",
          direction === "right" && "-right-2 top-1/2 -translate-y-1/2 border-l-0 border-b-0",
          direction === "bottom" && "left-1/2 -bottom-2 -translate-x-1/2 border-l-0 border-t-0"
        )}
      />
    </div>
  );
}

interface PeromfuWithMessageProps {
  message: string;
  mood?: PeromfuMood;
  peromfuPosition?: "left" | "right";
}

export function PeromfuWithMessage({ 
  message, 
  mood = "happy",
  peromfuPosition = "left" 
}: PeromfuWithMessageProps) {
  const speech = useSpeech();
  const locale = useLocale();

  const cleanMessage = useMemo(() => extractTextContent(message), [message]);
  const isNarrating = speech.isSpeaking && speech.currentText === cleanMessage;

  const handleToggleSpeech = () => {
    if (isNarrating) {
      speech.stop();
    } else {
      speech.speak(cleanMessage);
    }
  };

  const label = isNarrating
    ? (locale === "ms" ? "Berhenti" : "Stop")
    : (locale === "ms" ? "Dengar arahan" : "Listen to instructions");

  return (
    <div className={cn(
      "flex items-start gap-4 my-6",
      peromfuPosition === "right" && "flex-row-reverse"
    )}>
      <PeromfuCharacter mood={mood} size="md" isSpeaking={isNarrating} />
      <SpeechBubble 
        direction={peromfuPosition === "left" ? "left" : "right"}
        className="flex-1"
      >
        <div className="flex items-start justify-between gap-3">
          <p
            className={cn(
              "text-base leading-relaxed m-0 flex-1 transition-colors duration-300",
              isNarrating && speech.isVisualOnly && "bg-yellow-200/80 dark:bg-yellow-500/30 text-amber-900 dark:text-yellow-100 rounded px-1.5 py-0.5 animate-pulse"
            )}
          >
            {message}
          </p>
          <button
            type="button"
            onClick={handleToggleSpeech}
            aria-label={label}
            title={label}
            data-testid="speech-bubble-speaker-btn"
            className={cn(
              "shrink-0 min-w-[44px] min-h-[44px] p-2 rounded-xl border-2 flex items-center justify-center transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-primary",
              isNarrating
                ? "bg-red-500/10 border-red-500 text-red-600 hover:bg-red-500/20"
                : "bg-primary/10 border-primary/30 text-primary hover:bg-primary/20"
            )}
          >
            {isNarrating ? (
              <VolumeX className="w-5 h-5" />
            ) : (
              <Volume2 className="w-5 h-5" />
            )}
          </button>
        </div>
      </SpeechBubble>
    </div>
  );
}
