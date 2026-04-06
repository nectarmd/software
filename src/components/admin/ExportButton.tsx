'use client'

export default function ExportButton() {
  function handleExport() {
    window.location.href = '/api/admin/leads/export'
  }

  return (
    <button
      onClick={handleExport}
      className="inline-flex items-center gap-2 bg-brand-dark border border-brand-border hover:border-whatsapp text-gray-300 hover:text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors duration-200"
    >
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
      </svg>
      Exportar CSV
    </button>
  )
}
