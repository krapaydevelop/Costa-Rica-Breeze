import { DpoLink } from "@/components/dpo-link";
import { SiteFooter } from "@/components/layout/site-footer";

export default function PrivacyPage() {
  return (
    <>
      <main className="mx-auto max-w-3xl px-6 py-16">
        <h1 className="text-3xl font-semibold tracking-tight">Privacy Policy</h1>
        <p className="mt-4 text-surface-charcoal/80">
          The full policy is being finalised. For data protection enquiries, please
          contact us at +256 740 517 889.
        </p>
        <section
          className="mt-10 border-t border-surface-charcoal/10 pt-8"
          aria-labelledby="data-protection-heading"
        >
          <h2 id="data-protection-heading" className="text-xl font-semibold tracking-tight">
            Data Protection
          </h2>
          <p className="mt-3 text-surface-charcoal/80">
            For data protection enquiries, contact our Data Protection Officer.
          </p>
          <p className="mt-3">
            <DpoLink />
          </p>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
