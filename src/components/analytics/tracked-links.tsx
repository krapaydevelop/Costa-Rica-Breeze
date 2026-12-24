"use client";

import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from "react";
import {
  trackEvent,
  type AnalyticsLinkLocation,
  type AnalyticsService,
} from "@/lib/analytics/events";

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string;
  location: AnalyticsLinkLocation;
  service?: AnalyticsService;
};

function eventParams(location: AnalyticsLinkLocation, service?: AnalyticsService) {
  return service ? { location, service } : { location };
}

export function CallLink({
  href,
  location,
  service,
  onClick,
  children,
  ...props
}: LinkProps & { children: ReactNode }) {
  return (
    <a
      {...props}
      href={href}
      onClick={(event: MouseEvent<HTMLAnchorElement>) => {
        onClick?.(event);
        trackEvent("tel_click", eventParams(location, service));
      }}
    >
      {children}
    </a>
  );
}

export function WhatsAppLink({
  href,
  location,
  service,
  onClick,
  target,
  rel,
  children,
  ...props
}: LinkProps & { children: ReactNode }) {
  return (
    <a
      {...props}
      href={href}
      target={target ?? "_blank"}
      rel={rel ?? "noopener noreferrer"}
      onClick={(event: MouseEvent<HTMLAnchorElement>) => {
        onClick?.(event);
        trackEvent("whatsapp_click", eventParams(location, service));
      }}
    >
      {children}
    </a>
  );
}

export function DirectionsLink({
  href,
  children,
  ...props
}: Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string;
  children: ReactNode;
}) {
  return (
    <a
      {...props}
      href={href}
      onClick={() => trackEvent("directions_click", { location: "homepage" })}
    >
      {children}
    </a>
  );
}
