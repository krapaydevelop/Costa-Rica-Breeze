import { canTransitionBooking, canTransitionEnquiry, type BookingStatus, type EnquiryStatus } from "@/lib/booking-status";

export type PipelineStatus = "new" | "contacted" | "confirmed" | "completed" | "cancelled";

export function normalizePipelineStatus(recordType: "booking" | "enquiry", status: string): PipelineStatus {
  const value = status.toLowerCase();
  if (recordType === "booking") {
    if (value === "pending") return "new";
    if (value === "confirmed") return "confirmed";
    if (value === "contacted") return "contacted";
    if (value === "completed") return "completed";
    return "cancelled";
  }
  if (value === "new") return "new";
  if (value === "open" || value === "contacted") return "contacted";
  if (value === "resolved") return "completed";
  return "cancelled";
}

export function canTransitionPipeline(recordType: "booking" | "enquiry", from: PipelineStatus, to: PipelineStatus): boolean {
  if (recordType === "booking") {
    const mapping: Record<PipelineStatus, BookingStatus> = {
      new: "Pending", contacted: "Contacted", confirmed: "Confirmed", completed: "Completed", cancelled: "Cancelled",
    };
    return canTransitionBooking(mapping[from], mapping[to]);
  }
  const mapping: Record<PipelineStatus, EnquiryStatus> = {
    new: "New", contacted: "Contacted", confirmed: "Contacted", completed: "Resolved", cancelled: "Closed",
  };
  if (to === "confirmed") return false;
  return canTransitionEnquiry(mapping[from], mapping[to]);
}

export function databasePipelineStatus(recordType: "booking" | "enquiry", status: PipelineStatus): string {
  if (recordType === "booking") {
    return ({ new: "Pending", contacted: "Contacted", confirmed: "Confirmed", completed: "Completed", cancelled: "Cancelled" } satisfies Record<PipelineStatus, string>)[status];
  }
  return ({ new: "New", contacted: "Contacted", confirmed: "Contacted", completed: "Resolved", cancelled: "Closed" } satisfies Record<PipelineStatus, string>)[status];
}
