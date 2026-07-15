"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

const KEY = "tbn:profile";

export interface Profile {
  name: string;
  defaultIntent: "" | "buy" | "rent";
  homeCity: string;
  minBeds: number | null;
  maxBudget: number | null;
  /** Local preference — surface matches when the user returns (no push/spam). */
  notifyMatches: boolean;
}

const DEFAULT: Profile = {
  name: "",
  defaultIntent: "",
  homeCity: "",
  minBeds: null,
  maxBudget: null,
  notifyMatches: true,
};
const DEFAULT_JSON = JSON.stringify(DEFAULT);

const listeners = new Set<() => void>();
let snapshot = DEFAULT_JSON;
let initialized = false;

function readStorage(): string {
  try {
    return localStorage.getItem(KEY) ?? DEFAULT_JSON;
  } catch {
    return DEFAULT_JSON;
  }
}

function ensureInit() {
  if (initialized || typeof window === "undefined") return;
  snapshot = readStorage();
  initialized = true;
}

function parse(json: string): Profile {
  try {
    return { ...DEFAULT, ...JSON.parse(json) };
  } catch {
    return DEFAULT;
  }
}

function emit() {
  for (const listener of listeners) listener();
}

export function updateProfile(patch: Partial<Profile>) {
  ensureInit();
  snapshot = JSON.stringify({ ...parse(snapshot), ...patch });
  try {
    localStorage.setItem(KEY, snapshot);
  } catch {
    // ignore
  }
  emit();
}

function subscribe(callback: () => void) {
  ensureInit();
  listeners.add(callback);
  function onStorage(event: StorageEvent) {
    if (event.key === KEY) {
      snapshot = event.newValue ?? DEFAULT_JSON;
      emit();
    }
  }
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot() {
  ensureInit();
  return snapshot;
}

function getServerSnapshot() {
  return DEFAULT_JSON;
}

export function useProfile() {
  const json = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const hydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const profile = useMemo(() => parse(json), [json]);
  const update = useCallback(
    (patch: Partial<Profile>) => updateProfile(patch),
    [],
  );
  return { profile, hydrated, update };
}
