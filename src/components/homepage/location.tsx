
export function Location({ address }: { address: string }) {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
  return (
    <section className="bg-surface-ivory">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-3xl font-semibold tracking-tight">Location</h2>
        <p className="mt-4 text-lg">{address}</p>
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-block rounded bg-brand-emerald px-5 py-2.5 text-sm font-medium text-surface-ivory hover:bg-brand-forest"
        >
          Directions
        </a>
      </div>
    </section>
  );
}
