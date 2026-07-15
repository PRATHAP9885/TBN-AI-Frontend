"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

const KEY = "tbn:notifs-read";

/** Tracks which derived-notification ids the user has already seen. */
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

export function markNotificationsRead(ids: string[]) {
  ensureInit();
  const merged = Array.from(new Set([...parse(snapshot), ...ids]));
  snapshot = JSON.stringify(merged);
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

export function useReadNotifications() {
  const json = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const hydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const readIds = useMemo(() => parse(json), [json]);
  const markAllRead = useCallback(
    (ids: string[]) => markNotificationsRead(ids),
    [],
  );
  return { readIds, hydrated, markAllRead };
}
