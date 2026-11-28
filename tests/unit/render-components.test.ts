import { describe, it, expect } from "vitest";
import React from "react";
import { MenuList } from "@/components/menu/menu-list";
import { ServiceList, PackageList } from "@/components/services/service-list";
import { EventGrid } from "@/components/events/event-grid";
import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { PromotionList } from "@/components/promotions/promotion-list";
import { FaqList } from "@/components/faqs/faq-list";

function containsText(node: React.ReactNode, text: string): boolean {
  if (node == null) return false;
  if (typeof node === "string") return node.includes(text);
  if (Array.isArray(node)) return node.some((n) => containsText(n, text));
  if (typeof node === "object" && "children" in node) {
    return containsText((node as { children?: React.ReactNode }).children, text);
  }
  if (typeof node === "object" && "props" in node) {
    return containsText((node as { props?: { children?: React.ReactNode } }).props?.children, text);
  }
  return false;
}

describe("render components (empty)", () => {
  it("MenuList returns null on empty", () => {
    expect(MenuList({ items: [] as any })).toBeNull();
  });
  it("ServiceList returns null on empty", () => {
    expect(ServiceList({ items: [] as any })).toBeNull();
  });
  it("PackageList returns null on empty", () => {
    expect(PackageList({ items: [] as any })).toBeNull();
  });
  it("EventGrid returns null on empty", () => {
    expect(EventGrid({ items: [] as any })).toBeNull();
  });
  it("GalleryGrid returns null on empty", () => {
    expect(GalleryGrid({ items: [] as any })).toBeNull();
  });
  it("PromotionList returns null on empty", () => {
    expect(PromotionList({ items: [] as any })).toBeNull();
  });
  it("FaqList returns null on empty", () => {
    expect(FaqList({ items: [] as any })).toBeNull();
  });
});

describe("render components (populated)", () => {
  it("MenuList renders item name", () => {
    const el = MenuList({ items: [{ id: "1", name: "TestDish", price: 1000 } as any] });
    expect(containsText(el, "TestDish")).toBe(true);
  });
  it("ServiceList renders item name", () => {
    const el = ServiceList({ items: [{ id: "1", name: "TestService", price: 1000 } as any] });
    expect(containsText(el, "TestService")).toBe(true);
  });
  it("PackageList renders item name", () => {
    const el = PackageList({ items: [{ id: "1", name: "TestPackage", price: 1000 } as any] });
    expect(containsText(el, "TestPackage")).toBe(true);
  });
  it("EventGrid renders item title", () => {
    const el = EventGrid({ items: [{ id: "1", title: "TestEvent" } as any] });
    expect(containsText(el, "TestEvent")).toBe(true);
  });
  it("GalleryGrid renders item alt", () => {
    const el = GalleryGrid({ items: [{ id: "1", title: "TestImage" } as any] });
    expect(containsText(el, "TestImage")).toBe(true);
  });
  it("PromotionList renders item title", () => {
    const el = PromotionList({ items: [{ id: "1", title: "TestPromo" } as any] });
    expect(containsText(el, "TestPromo")).toBe(true);
  });
  it("FaqList renders item question", () => {
    const el = FaqList({ items: [{ id: "1", question: "TestQ" } as any] });
    expect(containsText(el, "TestQ")).toBe(true);
  });
});
