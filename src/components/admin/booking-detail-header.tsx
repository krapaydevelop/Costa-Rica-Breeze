export function BookingDetailHeader({
  reference,
  customer,
  status,
  department,
}: {
  reference: string;
  customer: string;
  status: string;
  department: string | null;
}) {
  return (
    <div className="mb-4">
      <h1 className="text-2xl font-semibold">
        Booking <span className="font-mono text-base text-gray-600">{reference}</span>
      </h1>
      <div className="flex gap-3 mt-2 text-sm text-gray-600">
        <span>{customer}</span>
        <span>·</span>
        <span>{status}</span>
        {department && (
          <>
            <span>·</span>
            <span>{department}</span>
          </>
        )}
      </div>
    </div>
  );
}
