export function TopBar({ email }: { email: string }) {
  return (
    <header className="flex items-center justify-between border-b px-6 py-3">
      <span className="text-sm text-surface-charcoal/70">{email}</span>
      <form action="/admin/logout" method="POST">
        <button type="submit" className="text-sm text-brand-emerald hover:underline">Sign out</button>
      </form>
    </header>
  );
}
