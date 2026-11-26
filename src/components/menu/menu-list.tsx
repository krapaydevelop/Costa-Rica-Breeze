import { formatUGX } from "@/lib/format";
import type { MenuItem } from "@/lib/content/menu";

export function MenuList({ items }: { items: MenuItem[] }) {
  if (items.length === 0) return null;
  return (
    <ul className="mt-6 divide-y divide-surface-charcoal/10">
      {items.map((item) => (
        <li key={item.id} className="py-4">
          <div className="flex items-baseline justify-between gap-4">
            <span className="font-medium">{item.name}</span>
            <span className="text-sm text-surface-charcoal/70">
              {formatUGX(item.price)}
            </span>
          </div>
          {item.description && (
            <p className="mt-1 text-sm text-surface-charcoal/70">{item.description}</p>
          )}
        </li>
      ))}
    </ul>
  );
}
