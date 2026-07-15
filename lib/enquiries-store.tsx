"use client";

import { useMemo, useSyncExternalStore } from "react";

const KEY = "tbn:enquiries";

export type LeadStatus = "new" | "contacted" | "scheduled" | "closed";

export interface Enquiry {
  id: string;
  /** The property/listing id the enquiry is about. */
  propertyId: string;
  propertyTitle: string;
  name: string;
  message: string;
  status: LeadStatus;
  /** Scheduled visit time (ms), if any. */
  visitAt?: number;
  createdAt: number;
}

/**
 * Buyer enquiries, stored on-device. Real user actions — recorded when someone
 * requests a viewing — never fabricated. A seller's inbox reads the ones on
 * their listings.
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

function parse(json: string): Enquiry[] {
  try {
    const value = JSON.parse(json);
    if (!Array.isArray(value)) return [];
    // Normalise older records that predate the status field.
    return value.map((e: Enquiry) => ({ ...e, status: e.status ?? "new" }));
  } catch {
    return [];
  }
}

function emit() {
  for (const listener of listeners) listener();
}

function persist(next: Enquiry[]) {
  snapshot = JSON.stringify(next);
  try {
    localStorage.setItem(KEY, snapshot);
  } catch {
    // ignore
  }
  emit();
}

export function addEnquiry(
  input: Omit<Enquiry, "id" | "createdAt" | "status">,
): Enquiry {
  ensureInit();
  const enquiry: Enquiry = {
    ...input,
    id: `enq-${Date.now()}`,
    status: "new",
    createdAt: Date.now(),
  };
  persist([enquiry, ...parse(snapshot)]);
  return enquiry;
}

export function updateEnquiry(id: string, patch: Partial<Enquiry>) {
  ensureInit();
  persist(
    parse(snapshot).map((e) => (e.id === id ? { ...e, ...patch } : e)),
  );
}

export function removeEnquiry(id: string) {
  ensureInit();
  persist(parse(snapshot).filter((e) => e.id !== id));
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

export function useEnquiries(): { enquiries: Enquiry[]; hydrated: boolean } {
  const json = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const hydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const enquiries = useMemo(() => parse(json), [json]);
  return { enquiries, hydrated };
}
