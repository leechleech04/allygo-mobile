import { create } from "zustand";

import { AuthSessionPayload, StoredSession } from "../types/auth";
import {
  clearStoredSession,
  readStoredSession,
  writeStoredSession,
} from "./token-storage";
import {
  createStoredSession,
  hasUsableAccessToken,
  refreshStoredSession,
} from "./session-manager";

type AuthStatus = "idle" | "loading" | "authenticated" | "anonymous";

interface AuthState {
  status: AuthStatus;
  session: StoredSession | null;
  initialize: () => Promise<void>;
  establish: (payload: AuthSessionPayload) => Promise<void>;
  clear: () => Promise<void>;
  markOnboardingComplete: () => Promise<void>;
}

let initializationPromise: Promise<void> | null = null;

export const useAuthStore = create<AuthState>((set, get) => ({
  status: "idle",
  session: null,
  initialize: async () => {
    if (get().status === "loading" && initializationPromise) {
      return initializationPromise;
    }
    if (get().status !== "idle") return;

    set({ status: "loading" });
    initializationPromise = (async () => {
      try {
        let session = await readStoredSession();
        if (session && !hasUsableAccessToken(session)) {
          try {
            session = await refreshStoredSession();
          } catch {
            // A transient refresh failure keeps the saved session so the next
            // authenticated request can retry. Invalid refresh tokens are cleared.
            session = await readStoredSession();
          }
        }
        set({ session, status: session ? "authenticated" : "anonymous" });
      } catch {
        set({ session: null, status: "anonymous" });
      }
    })().finally(() => {
      initializationPromise = null;
    });

    return initializationPromise;
  },
  establish: async (payload) => {
    const session = createStoredSession(payload);
    await writeStoredSession(session);
    set({ session, status: "authenticated" });
  },
  clear: async () => {
    await clearStoredSession();
    set({ session: null, status: "anonymous" });
  },
  markOnboardingComplete: async () => {
    const current = get().session;
    if (!current) return;
    const session = {
      ...current,
      user: { ...current.user, onboardingCompleted: true },
    };
    await writeStoredSession(session);
    set({ session });
  },
}));
