import type { Faq } from "@/lib/content/faqs";

export function FaqList({ items }: { items: Faq[] }) {
  if (items.length === 0) return null;
  return (
    <ul className="mt-6 divide-y divide-surface-charcoal/10">
      {items.map((f) => (
        <li key={f.id} className="py-4">
          <div className="font-medium">{f.question}</div>
          <p className="mt-1 text-sm text-surface-charcoal/70">{f.answer}</p>
        </li>
      ))}
    </ul>
  );
}
