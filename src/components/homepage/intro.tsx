export function Intro({
  brandName,
  description,
  address,
}: {
  brandName: string;
  description: string;
  address: string;
}) {
  return (
    <section className="bg-surface-ivory">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-16 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight">{brandName}</h2>
          <p className="mt-4 text-lg text-surface-charcoal/80">{description}</p>
          <p className="mt-4 text-sm text-surface-charcoal/60">{address}</p>
        </div>
        <div className="flex items-center justify-center rounded bg-brand-forest p-12 text-surface-ivory/60">
          <p className="text-sm italic">Photographs coming soon.</p>
        </div>
      </div>
    </section>
  );
}
