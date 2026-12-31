import { BUSINESS, getDpoMailto } from "@/lib/site-settings";

export function DpoLink() {
  return (
    <a
      href={getDpoMailto()}
      aria-label="Contact our Data Protection Officer"
      className="underline"
      rel="noopener noreferrer"
    >
      {BUSINESS.dpoEmail}
    </a>
  );
}
