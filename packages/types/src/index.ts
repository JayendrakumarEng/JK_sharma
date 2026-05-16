export type SessionMode = "practice" | "live";

export type Session = {
  id: string;
  startedAt: number;
  endedAt?: number;
  mode: SessionMode;
  locale: string;
};

export type DisplayMode = "overlay" | "detached-window";
