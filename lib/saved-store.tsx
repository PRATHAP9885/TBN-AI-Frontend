"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

const KEY = "tbn:saved";

/**
 * Persistent "saved homes" — real client-side persistence via localStorage (no
 * account required, nothing sent to a server). Lets a buyer hold onto homes to
 * compare with family later (Bible §30), surviving reloads and syncing tabs.
 *
 * Implemented as a module-level external store read through `useSyncExternalStore`
 * — the SSR-safe, effect-free way to subscribe React to an outside data source.
 */
const listeners = new Set<() => void>();
let snapshot = "[]"; // JSON string; stable identity between changes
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

function parse(json: string): string[] {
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

function write(next: string[]) {
  snapshot = JSON.stringify(next);
  try {
    localStorage.setItem(KEY, snapshot);
  } catch {
    // ignore quota / privacy-mode failures
  }
  emit();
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

export function toggleSaved(id: string) {
  ensureInit();
  const current = parse(snapshot);
  write(current.includes(id) ? current.filter((x) => x !== id) : [id, ...current]);
}

export function removeSaved(id: string) {
  ensureInit();
  write(parse(snapshot).filter((x) => x !== id));
}

export function useSaved() {
  const json = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  // `false` on the server and first client paint, `true` after hydration — lets
  // UI avoid a flash of empty state without any effect-driven setState.
  const hydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const saved = useMemo(() => parse(json), [json]);
  const isSaved = useCallback((id: string) => saved.includes(id), [saved]);

  return {
    saved,
    isSaved,
    toggle: toggleSaved,
    remove: removeSaved,
    count: saved.length,
    hydrated,
  };
}
