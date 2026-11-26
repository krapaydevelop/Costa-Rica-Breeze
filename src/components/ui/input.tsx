import * as React from "react";

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(function Input({ className = "", ...props }, ref) {
  return (
    <input
      ref={ref}
      className={`block w-full rounded border border-surface-charcoal/20 bg-surface-ivory px-3 py-2 text-sm text-surface-charcoal placeholder:text-surface-charcoal/40 focus:border-brand-emerald focus:outline-none focus:ring-1 focus:ring-brand-emerald ${className}`}
      {...props}
    />
  );
});
