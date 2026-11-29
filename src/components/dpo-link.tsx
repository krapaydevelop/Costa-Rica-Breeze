"use client";

import { useState } from "react";

export function DpoLink() {
  const [href, setHref] = useState<string | null>(null);
  const parts = ["info", "fizokratel", "@", "gmail", ".", "com"];
  const build = () => "mailto:" + parts.join("");
  return (
    <a
      href={href ?? "#"}
      onClick={(e) => {
        if (!href) {
          e.preventDefault();
          const h = build();
          setHref(h);
          window.location.href = h;
        }
      }}
      rel="noopener noreferrer"
      aria-label="Contact our Data Protection Officer"
      className="underline"
    >
      Contact our Data Protection Officer
    </a>
  );
}
