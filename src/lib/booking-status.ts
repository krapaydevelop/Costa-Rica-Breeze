export type BookingStatus = "Pending" | "Contacted" | "Confirmed" | "Completed" | "Cancelled" | "Rejected";
export type EnquiryStatus = "New" | "Open" | "Contacted" | "Resolved" | "Closed";

export const BOOKING_TRANSITIONS: Record<BookingStatus, BookingStatus[]> = {
  Pending: ["Contacted", "Confirmed", "Cancelled", "Rejected"],
  Contacted: ["Confirmed", "Cancelled", "Rejected"],
  Confirmed: ["Completed", "Cancelled"],
  Completed: [],
  Cancelled: [],
  Rejected: [],
};

export const ENQUIRY_TRANSITIONS: Record<EnquiryStatus, EnquiryStatus[]> = {
  New: ["Open", "Contacted", "Resolved", "Closed"],
  Open: ["Contacted", "Resolved", "Closed"],
  Contacted: ["Resolved", "Closed"],
  Resolved: [],
  Closed: [],
};

export function canTransitionBooking(current: BookingStatus, next: BookingStatus): boolean {
  return BOOKING_TRANSITIONS[current]?.includes(next) ?? false;
}

export function canTransitionEnquiry(current: EnquiryStatus, next: EnquiryStatus): boolean {
  return ENQUIRY_TRANSITIONS[current]?.includes(next) ?? false;
}

export function isTerminalBooking(status: BookingStatus): boolean {
  return BOOKING_TRANSITIONS[status]?.length === 0;
}

export function isTerminalEnquiry(status: EnquiryStatus): boolean {
  return ENQUIRY_TRANSITIONS[status]?.length === 0;
}
