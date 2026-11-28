import { describe, it, expect } from "vitest";
import { canTransitionBooking, canTransitionEnquiry, isTerminalBooking, isTerminalEnquiry } from "@/lib/booking-status";

describe("booking status transitions", () => {
  it("canTransition('Pending', 'Confirmed') -> true", () => {
    expect(canTransitionBooking("Pending", "Confirmed")).toBe(true);
  });
  it("canTransition('Pending', 'Completed') -> false (must go through Confirmed)", () => {
    expect(canTransitionBooking("Pending", "Completed")).toBe(false);
  });
  it("canTransition('Confirmed', 'Completed') -> true", () => {
    expect(canTransitionBooking("Confirmed", "Completed")).toBe(true);
  });
  it("canTransition('Completed', 'Pending') -> false (terminal)", () => {
    expect(canTransitionBooking("Completed", "Pending")).toBe(false);
  });
  it("canTransition('Cancelled', anything) -> false", () => {
    expect(canTransitionBooking("Cancelled", "Pending")).toBe(false);
    expect(canTransitionBooking("Cancelled", "Confirmed")).toBe(false);
  });
  it("terminal states are terminal", () => {
    expect(isTerminalBooking("Completed")).toBe(true);
    expect(isTerminalBooking("Cancelled")).toBe(true);
    expect(isTerminalBooking("Rejected")).toBe(true);
    expect(isTerminalBooking("Pending")).toBe(false);
  });
});

describe("enquiry status transitions", () => {
  it("canTransition('New', 'Open') -> true", () => {
    expect(canTransitionEnquiry("New", "Open")).toBe(true);
  });
  it("canTransition('New', 'Resolved') -> true (per spec)", () => {
    expect(canTransitionEnquiry("New", "Resolved")).toBe(true);
  });
  it("canTransition('Contacted', 'Resolved') -> true", () => {
    expect(canTransitionEnquiry("Contacted", "Resolved")).toBe(true);
  });
  it("canTransition('Resolved', 'New') -> false (terminal)", () => {
    expect(canTransitionEnquiry("Resolved", "New")).toBe(false);
  });
  it("canTransition('Closed', anything) -> false", () => {
    expect(canTransitionEnquiry("Closed", "New")).toBe(false);
    expect(canTransitionEnquiry("Closed", "Open")).toBe(false);
  });
  it("terminal states are terminal", () => {
    expect(isTerminalEnquiry("Resolved")).toBe(true);
    expect(isTerminalEnquiry("Closed")).toBe(true);
    expect(isTerminalEnquiry("New")).toBe(false);
  });
});
