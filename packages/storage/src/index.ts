import type { Session } from "@packages/types";

export interface SessionStore {
  save(session: Session): Promise<void>;
}
