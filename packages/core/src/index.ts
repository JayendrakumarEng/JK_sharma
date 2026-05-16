import type { DisplayMode, Session, SessionMode } from "@packages/types";

export const createSession = (mode: SessionMode, locale: string): Session => ({
  id: crypto.randomUUID(),
  startedAt: Date.now(),
  mode,
  locale
});

export const getDisplayMode = (config: { safeMode: boolean; meetingType: "meet" | "zoom"; }): DisplayMode =>
  config.safeMode ? "detached-window" : "overlay";
