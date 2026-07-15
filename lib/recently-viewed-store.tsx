"use client";

import { useSyncExternalStore } from "react";

const KEY = "tbn:recently-viewed";
const MAX = 10;

/**
 * Recently-viewed homes — private, on-device history so a buyer can pick up
 * where they left off. Same effect-free external-store pattern as saved homes.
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

/** Move `id` to the front, dedupe, and cap the history length. */
export function recordView(id: string) {
  ensureInit();
  const next = [id, ...parse(snapshot).filter((x) => x !== id)].slice(0, MAX);
  snapshot = JSON.stringify(next);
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

export function useRecentlyViewed(): { ids: string[]; hydrated: boolean } {
  const json = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const hydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  return { ids: parse(json), hydrated };
}
