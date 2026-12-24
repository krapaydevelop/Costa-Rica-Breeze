import { BUSINESS, getDpoMailto } from "@/lib/site-settings";

export function DpoLink() {
  return (
    <a href={getDpoMailto()} aria-label="Email the Data Protection Officer" className="underline">
      {BUSINESS.dpoEmail}
    </a>
  );
}
