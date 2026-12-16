"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { NAV_LINKS } from "@/lib/nav-links";

export function MobileDrawer() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        aria-label="Open menu"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-gray-200 bg-white text-gray-900 shadow-sm transition-colors hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold focus-visible:ring-offset-2 xl:hidden"
      >
        <span aria-hidden="true" className="text-xl leading-none text-gray-900">☰</span>
      </button>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        aria-hidden={!open}
        className={`fixed inset-y-0 right-0 z-50 w-72 transform bg-[#033337] text-surface-ivory shadow-xl transition-transform duration-200 ease-out xl:hidden ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-6 py-4">
          <Link href="/" aria-label="Costa Rica Breeze — Home" className="flex items-center gap-2">
            <Image
              src="/images/brand/costa-rica-breeze-logo.jpg"
              alt="Costa Rica Breeze"
              width={1080}
              height={1080}
              className="h-8 w-auto md:h-10"
            />
          </Link>
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="rounded p-2"
          >
            <span aria-hidden="true" className="text-xl leading-none">✕</span>
          </button>
        </div>
        <ul className="space-y-3 px-6 py-4">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                className="block text-base font-medium hover:text-accent-gold"
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-4 inline-block rounded bg-accent-gold px-4 py-2 text-sm font-medium text-brand-emerald"
            >
              Book Now
            </Link>
          </li>
        </ul>
      </div>
      {open && (
        <button
          type="button"
          aria-label="Close menu overlay"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-40 bg-surface-charcoal/50 xl:hidden"
        />
      )}
    </>
  );
}
