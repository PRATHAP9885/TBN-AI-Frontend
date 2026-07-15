"use client";

import { useEffect } from "react";
import { recordView } from "@/lib/recently-viewed-store";

/** Records a property view into on-device history. Renders nothing. */
export function TrackView({ id }: { id: string }) {
  useEffect(() => {
    recordView(id);
  }, [id]);
  return null;
}
