'use client'

import { useState } from 'react'

interface Lead {
  id: number
  nome: string
  whatsapp: string
  source: string | null
  campaign: string | null
  gclid: string | null
  createdAt: Date | string
}

interface LeadsTableProps {
  initialLeads: Lead[]
  total: number
}

const PAGE_SIZE = 50

export default function LeadsTable({ initialLeads, total }: LeadsTableProps) {
  const [leads, setLeads] = useState<Lead[]>(initialLeads)
  const [page, setPage] = useState(1)
  const [totalCount, setTotalCount] = useState(total)
  const [loading, setLoading] = useState(false)
  const [search, setSearch] = useState('')

  const totalPages = Math.ceil(totalCount / PAGE_SIZE)

  async function fetchLeads(newPage: number, query: string) {
    setLoading(true)
    try {
      const params = new URLSearchParams({
        page: String(newPage),
        pageSize: String(PAGE_SIZE),
      })
      if (query) params.set('search', query)

      const res = await fetch(`/api/admin/leads?${params}`)
      if (res.ok) {
        const data = await res.json()
        setLeads(data.leads)
        setTotalCount(data.total)
        setPage(newPage)
      }
    } finally {
      setLoading(false)
    }
  }

  async function handleSearch(e: React.FormEvent) {
    e.preventDefault()
    await fetchLeads(1, search)
  }

  function formatDate(dateVal: Date | string) {
    const date = typeof dateVal === 'string' ? new Date(dateVal) : dateVal
    return date.toLocaleString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  function openWhatsApp(number: string) {
    const digits = number.replace(/\D/g, '')
    window.open(`https://wa.me/${digits}`, '_blank')
  }

  return (
    <div>
      {/* Search */}
      <form onSubmit={handleSearch} className="px-6 py-4 border-b border-brand-border flex gap-3">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar por nome ou WhatsApp..."
          className="flex-1 bg-brand-dark border border-brand-border rounded-lg px-4 py-2 text-white placeholder-brand-muted text-sm focus:outline-none focus:border-whatsapp transition-colors"
        />
        <button
          type="submit"
          className="bg-whatsapp hover:bg-whatsapp-dark text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
        >
          Buscar
        </button>
        {search && (
          <button
            type="button"
            onClick={() => { setSearch(''); fetchLeads(1, '') }}
            className="text-brand-muted hover:text-white text-sm px-3 transition-colors"
          >
            Limpar
          </button>
        )}
      </form>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left border-b border-brand-border">
              <th className="px-6 py-3 text-brand-muted font-medium">#</th>
              <th className="px-6 py-3 text-brand-muted font-medium">Nome</th>
              <th className="px-6 py-3 text-brand-muted font-medium">WhatsApp</th>
              <th className="px-6 py-3 text-brand-muted font-medium hidden md:table-cell">Fonte</th>
              <th className="px-6 py-3 text-brand-muted font-medium hidden md:table-cell">Campanha</th>
              <th className="px-6 py-3 text-brand-muted font-medium">Data</th>
            </tr>
          </thead>
          <tbody className={loading ? 'opacity-50' : ''}>
            {leads.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-12 text-center text-brand-muted">
                  Nenhum lead encontrado
                </td>
              </tr>
            ) : (
              leads.map((lead) => (
                <tr
                  key={lead.id}
                  className="border-b border-brand-border/50 hover:bg-white/[0.02] transition-colors"
                >
                  <td className="px-6 py-4 text-brand-muted">{lead.id}</td>
                  <td className="px-6 py-4 text-white font-medium">{lead.nome}</td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => openWhatsApp(lead.whatsapp)}
                      className="flex items-center gap-2 text-whatsapp hover:text-whatsapp-dark transition-colors"
                    >
                      <svg className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                      </svg>
                      {lead.whatsapp}
                    </button>
                  </td>
                  <td className="px-6 py-4 text-brand-muted hidden md:table-cell">
                    {lead.source || '—'}
                  </td>
                  <td className="px-6 py-4 text-brand-muted hidden md:table-cell">
                    {lead.campaign || '—'}
                  </td>
                  <td className="px-6 py-4 text-brand-muted whitespace-nowrap">
                    {formatDate(lead.createdAt)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="px-6 py-4 flex items-center justify-between border-t border-brand-border">
          <span className="text-brand-muted text-sm">
            Página {page} de {totalPages}
          </span>
          <div className="flex gap-2">
            <button
              onClick={() => fetchLeads(page - 1, search)}
              disabled={page === 1 || loading}
              className="px-3 py-1.5 text-sm border border-brand-border rounded-lg text-gray-300 hover:border-whatsapp disabled:opacity-40 transition-colors"
            >
              Anterior
            </button>
            <button
              onClick={() => fetchLeads(page + 1, search)}
              disabled={page === totalPages || loading}
              className="px-3 py-1.5 text-sm border border-brand-border rounded-lg text-gray-300 hover:border-whatsapp disabled:opacity-40 transition-colors"
            >
              Próxima
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
