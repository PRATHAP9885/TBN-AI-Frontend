"use client";

import { useCallback, useSyncExternalStore } from "react";
import { getAuthProvider } from "./provider";
import type { Credentials, Session, SignUpInput } from "./types";

const KEY = "tbn:auth:session";
const COOKIE = "tbn_session";

/**
 * Reactive auth session. The token is mirrored into a cookie so Next middleware
 * can gate protected routes at the edge (in production the cookie carries the
 * JWT). Session state itself lives here and drives the UI.
 */
const listeners = new Set<() => void>();
let snapshot = "null";
let initialized = false;

function read(): string {
  try {
    return localStorage.getItem(KEY) ?? "null";
  } catch {
    return "null";
  }
}

function ensureInit() {
  if (initialized || typeof window === "undefined") return;
  snapshot = read();
  initialized = true;
}

function parseSession(json: string): Session | null {
  try {
    const s = JSON.parse(json) as Session | null;
    if (!s || !s.token) return null;
    if (s.expiresAt && s.expiresAt < Date.now()) return null;
    return s;
  } catch {
    return null;
  }
}

function emit() {
  for (const l of listeners) l();
}

function setCookie(token: string, expiresAt: number) {
  const maxAge = Math.max(0, Math.floor((expiresAt - Date.now()) / 1000));
  document.cookie = `${COOKIE}=${token}; path=/; max-age=${maxAge}; SameSite=Lax`;
}

function clearCookie() {
  document.cookie = `${COOKIE}=; path=/; max-age=0; SameSite=Lax`;
}

function persist(session: Session | null) {
  if (session) {
    snapshot = JSON.stringify(session);
    try {
      localStorage.setItem(KEY, snapshot);
    } catch {
      // ignore
    }
    setCookie(session.token, session.expiresAt);
  } else {
    snapshot = "null";
    try {
      localStorage.removeItem(KEY);
    } catch {
      // ignore
    }
    clearCookie();
  }
  emit();
}

function subscribe(cb: () => void) {
  ensureInit();
  listeners.add(cb);
  function onStorage(e: StorageEvent) {
    if (e.key === KEY) {
      snapshot = e.newValue ?? "null";
      emit();
    }
  }
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot() {
  ensureInit();
  return snapshot;
}

function getServerSnapshot() {
  return "null";
}

export type AuthStatus = "loading" | "authenticated" | "unauthenticated";

export function useAuth() {
  const json = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const hydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const session = parseSession(json);
  const user = session?.user ?? null;
  const status: AuthStatus = !hydrated
    ? "loading"
    : user
      ? "authenticated"
      : "unauthenticated";

  const signIn = useCallback(async (credentials: Credentials) => {
    const result = await getAuthProvider().signIn(credentials);
    if (result.ok) persist(result.session);
    return result;
  }, []);

  const signUp = useCallback(async (input: SignUpInput) => {
    const result = await getAuthProvider().signUp(input);
    if (result.ok) persist(result.session);
    return result;
  }, []);

  const signInWithGoogle = useCallback(async () => {
    const result = await getAuthProvider().signInWithGoogle();
    if (result.ok) persist(result.session);
    return result;
  }, []);

  const requestReset = useCallback(
    (email: string) => getAuthProvider().requestPasswordReset(email),
    [],
  );

  const resetPassword = useCallback(
    (token: string, password: string) =>
      getAuthProvider().resetPassword(token, password),
    [],
  );

  const signOut = useCallback(() => persist(null), []);

  return {
    user,
    status,
    signIn,
    signUp,
    signInWithGoogle,
    requestReset,
    resetPassword,
    signOut,
  };
}
