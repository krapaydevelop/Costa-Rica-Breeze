import type { Promotion } from "@/lib/content/promotions";

export function PromotionList({ items }: { items: Promotion[] }) {
  if (items.length === 0) return null;
  return (
    <ul className="mt-6 divide-y divide-surface-charcoal/10">
      {items.map((p) => (
        <li key={p.id} className="py-4">
          <div className="font-medium">{p.title}</div>
          {p.description && (
            <p className="mt-1 text-sm text-surface-charcoal/70">{p.description}</p>
          )}
        </li>
      ))}
    </ul>
  );
}
