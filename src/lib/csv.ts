type Row = Record<string, string | number | null | undefined>

function escapeCsv(value: string | number | null | undefined): string {
  if (value === null || value === undefined) return ''
  const str = String(value)
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`
  }
  return str
}

export function rowsToCsv(headers: string[], rows: Row[]): string {
  const BOM = '\uFEFF'
  const headerLine = headers.map(escapeCsv).join(',')
  const dataLines = rows.map((row) =>
    Object.values(row).map(escapeCsv).join(',')
  )
  return BOM + [headerLine, ...dataLines].join('\r\n')
}
