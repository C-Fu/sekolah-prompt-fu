"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useRef,
} from "react";
import { useLocale } from "next-intl";
import {
  isSpeechSupported,
  getAvailableVoices,
  resolveVoice,
  cancelSpeech,
  speakText,
} from "@/lib/kids/speech";
import { useMusicContext } from "@/components/kids/layout/background-music";

export const VOICE_ENABLED_KEY = "kids-voice-enabled";

export interface SpeechContextType {
  voiceEnabled: boolean;
  isSpeaking: boolean;
  isVisualOnly: boolean;
  currentText: string;
  speak: (text: string) => void;
  stop: () => void;
  toggleVoice: () => void;
}

const defaultSpeechContext: SpeechContextType = {
  voiceEnabled: true,
  isSpeaking: false,
  isVisualOnly: false,
  currentText: "",
  speak: () => {},
  stop: () => {},
  toggleVoice: () => {},
};

const SpeechContext = createContext<SpeechContextType>(defaultSpeechContext);

export function useSpeech(): SpeechContextType {
  return useContext(SpeechContext);
}

export function SpeechProvider({ children }: { children: React.ReactNode }) {
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isVisualOnly, setIsVisualOnly] = useState(false);
  const [currentText, setCurrentText] = useState("");

  const visualTimerRef = useRef<NodeJS.Timeout | null>(null);
  const musicContext = useMusicContext();
  const musicContextRef = useRef(musicContext);
  musicContextRef.current = musicContext;
  const locale = useLocale();

  // Load saved preference from localStorage with strict validation (T-30-02, D-09)
  useEffect(() => {
    try {
      const saved = localStorage.getItem(VOICE_ENABLED_KEY);
      // Defaults to true if null or "true"; strictly false otherwise
      if (saved === null || saved === "true") {
        setVoiceEnabled(true);
      } else {
        setVoiceEnabled(false);
      }
    } catch {
      setVoiceEnabled(true);
    }
  }, []);

  const stop = useCallback(() => {
    if (visualTimerRef.current) {
      clearTimeout(visualTimerRef.current);
      visualTimerRef.current = null;
    }
    cancelSpeech();
    setIsSpeaking(false);
    setIsVisualOnly(false);
    setCurrentText("");
    musicContextRef.current?.setDucked(false);
  }, []);

  const toggleVoice = useCallback(() => {
    setVoiceEnabled((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(VOICE_ENABLED_KEY, next.toString());
      } catch {
        // Ignore localStorage errors
      }
      if (!next) {
        stop();
      }
      return next;
    });
  }, [stop]);

  const handleSpeechEnd = useCallback(() => {
    setIsSpeaking(false);
    setIsVisualOnly(false);
    setCurrentText("");
    musicContextRef.current?.setDucked(false);
  }, []);

  const speak = useCallback(
    (text: string) => {
      if (!voiceEnabled) return;

      // Single-audio rule: clear visual pulses and cancel active speech (D-07)
      if (visualTimerRef.current) {
        clearTimeout(visualTimerRef.current);
        visualTimerRef.current = null;
      }
      cancelSpeech();

      const sanitized = (text || "").trim();
      if (!sanitized) return;

      setCurrentText(sanitized);

      const triggerVisualPulse = () => {
        setIsVisualOnly(true);
        setIsSpeaking(true);
        const wordCount = sanitized.split(/\s+/).filter(Boolean).length;
        const pulseDuration = Math.min(5000, Math.max(1500, wordCount * 300));
        visualTimerRef.current = setTimeout(() => {
          setIsSpeaking(false);
          setIsVisualOnly(false);
          setCurrentText("");
          visualTimerRef.current = null;
        }, pulseDuration);
      };

      if (!isSpeechSupported()) {
        triggerVisualPulse();
        return;
      }

      const executeSpeakWithVoice = (voices: SpeechSynthesisVoice[]) => {
        const resolution = resolveVoice(voices, locale);

        if (resolution.isVisualOnly || !resolution.voice) {
          triggerVisualPulse();
          return;
        }

        // Authentic voice found: duck background music to 20% and start speech (D-10)
        setIsVisualOnly(false);
        setIsSpeaking(true);
        musicContextRef.current?.setDucked(true);

        speakText(sanitized, {
          voice: resolution.voice,
          locale,
          onStart: () => {
            setIsSpeaking(true);
            musicContextRef.current?.setDucked(true);
          },
          onEnd: handleSpeechEnd,
          onError: handleSpeechEnd,
        });
      };

      const currentVoices = window.speechSynthesis.getVoices();
      if (currentVoices && currentVoices.length > 0) {
        executeSpeakWithVoice(currentVoices);
      } else {
        getAvailableVoices().then((loadedVoices) => {
          executeSpeakWithVoice(loadedVoices);
        });
      }
    },
    [voiceEnabled, locale, handleSpeechEnd]
  );

  // Lifecycle listeners: cancel on unmount or tab visibility change (D-08)
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        stop();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      stop();
    };
  }, [stop]);

  return (
    <SpeechContext.Provider
      value={{
        voiceEnabled,
        isSpeaking,
        isVisualOnly,
        currentText,
        speak,
        stop,
        toggleVoice,
      }}
    >
      {children}
    </SpeechContext.Provider>
  );
}
