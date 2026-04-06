import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  const leads = await prisma.lead.findMany({
    orderBy: { createdAt: 'desc' },
    select: {
      id: true,
      nome: true,
      whatsapp: true,
      source: true,
      medium: true,
      campaign: true,
      keyword: true,
      gclid: true,
      createdAt: true,
    },
  })

  const BOM = '\uFEFF'
  const headers = ['ID', 'Nome', 'WhatsApp', 'Fonte', 'Mídia', 'Campanha', 'Palavra-chave', 'GCLID', 'Data']

  function escape(val: string | number | null | undefined): string {
    if (val === null || val === undefined) return ''
    const str = String(val)
    if (str.includes(',') || str.includes('"') || str.includes('\n')) {
      return `"${str.replace(/"/g, '""')}"`
    }
    return str
  }

  const rows = leads.map((lead) => [
    escape(lead.id),
    escape(lead.nome),
    escape(lead.whatsapp),
    escape(lead.source),
    escape(lead.medium),
    escape(lead.campaign),
    escape(lead.keyword),
    escape(lead.gclid),
    escape(
      new Date(lead.createdAt).toLocaleString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    ),
  ])

  const csv =
    BOM +
    [headers.map(escape).join(','), ...rows.map((r) => r.join(','))].join('\r\n')

  const today = new Date().toISOString().split('T')[0]

  return new NextResponse(csv, {
    status: 200,
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="leads-nectar-${today}.csv"`,
      'Cache-Control': 'no-store',
    },
  })
}
