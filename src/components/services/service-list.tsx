import { formatUGX } from "@/lib/format";
import type { Service, ServicePackage } from "@/lib/content/services";

export function ServiceList({ items }: { items: Service[] }) {
  if (items.length === 0) return null;
  return (
    <ul className="mt-6 divide-y divide-surface-charcoal/10">
      {items.map((s) => (
        <li key={s.id} className="py-4">
          <div className="flex items-baseline justify-between gap-4">
            <span className="font-medium">{s.name}</span>
            <span className="text-sm text-surface-charcoal/70">
              {formatUGX(s.price)}
              {s.duration_minutes ? ` · ${s.duration_minutes} min` : ""}
            </span>
          </div>
          {s.description && (
            <p className="mt-1 text-sm text-surface-charcoal/70">{s.description}</p>
          )}
        </li>
      ))}
    </ul>
  );
}

export function PackageList({ items }: { items: ServicePackage[] }) {
  if (items.length === 0) return null;
  return (
    <ul className="mt-6 divide-y divide-surface-charcoal/10">
      {items.map((p) => (
        <li key={p.id} className="py-4">
          <div className="flex items-baseline justify-between gap-4">
            <span className="font-medium">{p.name}</span>
            <span className="text-sm text-surface-charcoal/70">
              {formatUGX(p.price)}
              {p.duration_minutes ? ` · ${p.duration_minutes} min` : ""}
            </span>
          </div>
          {p.description && (
            <p className="mt-1 text-sm text-surface-charcoal/70">{p.description}</p>
          )}
        </li>
      ))}
    </ul>
  );
}
