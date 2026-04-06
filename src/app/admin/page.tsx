import { prisma } from '@/lib/prisma'
import LeadsTable from '@/components/admin/LeadsTable'
import StatsCard from '@/components/admin/StatsCard'
import ExportButton from '@/components/admin/ExportButton'
import LogoutButton from '@/components/admin/LogoutButton'

async function getStats() {
  const now = new Date()
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const weekStart = new Date(todayStart)
  weekStart.setDate(weekStart.getDate() - 7)

  const [total, today, week] = await Promise.all([
    prisma.lead.count(),
    prisma.lead.count({ where: { createdAt: { gte: todayStart } } }),
    prisma.lead.count({ where: { createdAt: { gte: weekStart } } }),
  ])

  return { total, today, week }
}

async function getLeads(page = 1, pageSize = 50) {
  const skip = (page - 1) * pageSize
  const [leads, total] = await Promise.all([
    prisma.lead.findMany({
      orderBy: { createdAt: 'desc' },
      skip,
      take: pageSize,
    }),
    prisma.lead.count(),
  ])
  return { leads, total }
}

export default async function AdminPage() {
  const [stats, { leads, total }] = await Promise.all([
    getStats(),
    getLeads(),
  ])

  return (
    <div className="min-h-screen bg-brand-dark">
      {/* Navbar */}
      <header className="bg-brand-card border-b border-brand-border px-4 md:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-whatsapp flex items-center justify-center">
            <span className="text-white font-bold text-sm">N</span>
          </div>
          <div>
            <h1 className="text-white font-semibold text-sm">Nectar Marketing Digital</h1>
            <p className="text-brand-muted text-xs">Painel de Leads</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <ExportButton />
          <LogoutButton />
        </div>
      </header>

      <main className="px-4 md:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <StatsCard label="Total de Leads" value={stats.total} />
          <StatsCard label="Leads Hoje" value={stats.today} highlight />
          <StatsCard label="Últimos 7 dias" value={stats.week} />
        </div>

        {/* Table */}
        <div className="bg-brand-card border border-brand-border rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-brand-border flex items-center justify-between">
            <h2 className="text-white font-semibold">Leads Capturados</h2>
            <span className="text-brand-muted text-sm">{total} total</span>
          </div>
          <LeadsTable initialLeads={leads} total={total} />
        </div>
      </main>
    </div>
  )
}
