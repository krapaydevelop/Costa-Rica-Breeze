import Image from "next/image";
import Link from "next/link";
import { PLACEHOLDER_IMAGES } from "@/lib/images";

export function Hero({
  heading,
  description,
}: {
  heading: string;
  description: string;
}) {
  return (
    <section className="bg-brand-emerald text-surface-ivory">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <p className="text-sm uppercase tracking-widest text-accent-gold">
          Makerere Kavule · Bombo Road · Kampala
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-6xl">
          {heading}
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-surface-ivory/80">
          {description}
        </p>
        <Image
          src={PLACEHOLDER_IMAGES.hero}
          alt="[placeholder] Venue exterior"
          width={1600}
          height={600}
          className="mt-8 w-full h-auto object-cover rounded-md border border-surface-ivory/20"
        />
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="#experiences"
            className="rounded bg-accent-gold px-6 py-3 text-sm font-medium text-brand-emerald hover:bg-accent-amber"
          >
            Explore Our Experiences
          </Link>
          <Link
            href="/contact"
            className="rounded border border-surface-ivory px-6 py-3 text-sm font-medium hover:bg-surface-ivory hover:text-brand-emerald"
          >
            Make an Enquiry
          </Link>
        </div>
      </div>
    </section>
  );
}
