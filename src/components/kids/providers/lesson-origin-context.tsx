"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import {
  type LessonOrigin,
  DEFAULT_LESSON_ORIGIN,
  parseLessonOrigin,
  resolveOriginRoute,
} from "@/lib/kids/lesson-origin";

export interface LessonOriginContextValue {
  origin: LessonOrigin;
  world?: string | null;
  returnRoute: string;
  hubLabelKey: "level.map" | "level.planets";
}

const LessonOriginContext = createContext<LessonOriginContextValue>({
  origin: DEFAULT_LESSON_ORIGIN,
  world: null,
  returnRoute: resolveOriginRoute(DEFAULT_LESSON_ORIGIN),
  hubLabelKey: "level.map",
});

export interface LessonOriginProviderProps {
  children: React.ReactNode;
  initialOrigin?: LessonOrigin;
  initialWorld?: string | null;
}

export function LessonOriginProvider({
  children,
  initialOrigin,
  initialWorld,
}: LessonOriginProviderProps) {
  const [origin, setOrigin] = useState<LessonOrigin>(() => {
    return initialOrigin ? parseLessonOrigin(initialOrigin) : DEFAULT_LESSON_ORIGIN;
  });
  const [world, setWorld] = useState<string | null>(initialWorld ?? null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const queryOrigin = params.get("origin");
      const queryWorld = params.get("world");
      if (queryOrigin) {
        setOrigin(parseLessonOrigin(queryOrigin));
      }
      if (queryWorld) {
        setWorld(queryWorld.trim());
      }
    }
  }, []);

  const value: LessonOriginContextValue = {
    origin,
    world,
    returnRoute: resolveOriginRoute(origin, world),
    hubLabelKey: origin === "planets" ? "level.planets" : "level.map",
  };

  return (
    <LessonOriginContext.Provider value={value}>
      {children}
    </LessonOriginContext.Provider>
  );
}

export function useLessonOrigin(): LessonOriginContextValue {
  return useContext(LessonOriginContext);
}
