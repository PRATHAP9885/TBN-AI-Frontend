"use client";

import { useMemo, useSyncExternalStore } from "react";
import type { Listing, ListingStatus } from "@/lib/types";

const KEY = "tbn:listings";

/**
 * Seller listings, stored privately on-device (this prototype has no backend,
 * so nothing is uploaded). Same effect-free external-store pattern as the rest
 * of the app. Persisted writes are best-effort — if storage is full the change
 * still applies in-memory for the session.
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

function parse(json: string): Listing[] {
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

/** Returns true if the change persisted to storage (false if quota failed). */
function persist(next: Listing[]): boolean {
  snapshot = JSON.stringify(next);
  emit();
  try {
    localStorage.setItem(KEY, snapshot);
    return true;
  } catch {
    return false;
  }
}

export function getListings(): Listing[] {
  ensureInit();
  return parse(snapshot);
}

export function getListing(id: string): Listing | undefined {
  return getListings().find((l) => l.id === id);
}

export function createListing(): Listing {
  ensureInit();
  const now = Date.now();
  const listing: Listing = {
    id: `listing-${now}`,
    status: "draft",
    intent: "buy",
    propertyType: "Apartment",
    title: "",
    city: "",
    locality: "",
    priceInr: null,
    bedrooms: null,
    bathrooms: null,
    areaSqft: null,
    description: "",
    photos: [],
    createdAt: now,
    updatedAt: now,
  };
  persist([listing, ...getListings()]);
  return listing;
}

export function updateListing(id: string, patch: Partial<Listing>): boolean {
  ensureInit();
  return persist(
    getListings().map((l) =>
      l.id === id ? { ...l, ...patch, updatedAt: Date.now() } : l,
    ),
  );
}

export function setListingStatus(id: string, status: ListingStatus) {
  updateListing(id, { status });
}

export function removeListing(id: string) {
  ensureInit();
  persist(getListings().filter((l) => l.id !== id));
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

export function useListings(): { listings: Listing[]; hydrated: boolean } {
  const json = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const hydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const listings = useMemo(() => parse(json), [json]);
  return { listings, hydrated };
}
