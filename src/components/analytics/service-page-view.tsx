"use client";

import { useEffect } from "react";
import { trackEvent, type AnalyticsService } from "@/lib/analytics/events";

export function ServicePageView({ service }: { service: AnalyticsService }) {
  useEffect(() => {
    trackEvent("service_page_view", { service });
  }, [service]);

  return null;
}

export function MenuViewTracker({ category }: { category: "restaurant" | "bar" }) {
  useEffect(() => {
    trackEvent("menu_view", { category });
  }, [category]);

  return null;
}
