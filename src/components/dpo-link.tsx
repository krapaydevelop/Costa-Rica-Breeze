import { BUSINESS, getDpoMailto } from "@/lib/site-settings";

export function DpoLink() {
  return (
    <a href={getDpoMailto()} className="underline">
      {BUSINESS.dpoEmail}
    </a>
  );
}
