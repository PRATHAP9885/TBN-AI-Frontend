"use client";

import { useSyncExternalStore } from "react";

const KEY = "tbn:alerts";

export interface PropertyAlert {
  id: string;
  /** Human-readable summary of the saved search, e.g. "Rent · Pune · 2+ BHK". */
  label: string;
  /** The search querystring this alert re-runs, e.g. "intent=rent&city=Pune". */
  query: string;
  createdAt: number;
}

/**
 * Property alerts = saved searches the buyer wants to be notified about. Stored
 * on-device (same effect-free external-store pattern as saved homes). No emails
 * are sent from this prototype — nothing is claimed to be delivered.
 */
const listeners = new Set<() => void>();
let snapshot = "[]";
let initialized = false;

function readStorage(): string {
  try {
    return localStorage.getItem(KEY) ?? "[]";
  } catch {
    return "[]";
  }
}

function ensureInit() {
  if (initialized || typeof window === "undefined") return;
  snapshot = readStorage();
  initialized = true;
}

function parse(json: string): PropertyAlert[] {
  try {
    const value = JSON.parse(json);
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function emit() {
  for (const listener of listeners) listener();
}

function persist(next: PropertyAlert[]) {
  snapshot = JSON.stringify(next);
  try {
    localStorage.setItem(KEY, snapshot);
  } catch {
    // ignore
  }
  emit();
}

/** Add a saved-search alert, de-duplicated by its query. Returns false if it
 *  already exists. */
export function addAlert(alert: Omit<PropertyAlert, "id" | "createdAt">): boolean {
  ensureInit();
  const current = parse(snapshot);
  if (current.some((a) => a.query === alert.query)) return false;
  persist([
    { ...alert, id: `alert-${Date.now()}`, createdAt: Date.now() },
    ...current,
  ]);
  return true;
}

export function removeAlert(id: string) {
  ensureInit();
  persist(parse(snapshot).filter((a) => a.id !== id));
}

export function hasAlert(query: string): boolean {
  ensureInit();
  return parse(snapshot).some((a) => a.query === query);
}

function subscribe(callback: () => void) {
  ensureInit();
  listeners.add(callback);
  function onStorage(event: StorageEvent) {
    if (event.key === KEY) {
      snapshot = event.newValue ?? "[]";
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
  return "[]";
}

export function useAlerts(): { alerts: PropertyAlert[]; hydrated: boolean } {
  const json = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const hydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  return { alerts: parse(json), hydrated };
}
