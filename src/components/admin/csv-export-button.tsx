export function CsvExportButton({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      download
      className="inline-block px-3 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700"
    >
      {label}
    </a>
  );
}
