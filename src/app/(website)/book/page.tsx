import { BookingForm } from "@/components/booking/booking-form";

export default function BookPage() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-16">
      <h1 className="text-3xl font-semibold">Make a booking enquiry</h1>
      <p className="mt-2 text-surface-charcoal/70">
        Submit the form and we will contact you to confirm.
      </p>
      <BookingForm />
    </main>
  );
}
