export function safeCsv(headers: string[], rows: string[][]): string {
  const escapeCell = (cell: string): string => {
    let value = cell ?? "";
    if (/^[=+\-@\t\r]/.test(value)) value = "'" + value;
    if (/[",\n\r]/.test(value)) value = '"' + value.replace(/"/g, '""') + '"';
    return value;
  };

  const lines = [
    headers.map(escapeCell).join(","),
    ...rows.map((row) => row.map(escapeCell).join(",")),
  ];
  return "\uFEFF" + lines.join("\r\n");
}
