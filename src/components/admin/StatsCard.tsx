interface StatsCardProps {
  label: string
  value: number
  highlight?: boolean
}

export default function StatsCard({ label, value, highlight }: StatsCardProps) {
  return (
    <div
      className={`bg-brand-card border rounded-xl p-5 ${
        highlight ? 'border-whatsapp/40' : 'border-brand-border'
      }`}
    >
      <p className="text-brand-muted text-sm mb-1">{label}</p>
      <p
        className={`text-3xl font-bold ${
          highlight ? 'text-whatsapp' : 'text-white'
        }`}
      >
        {value.toLocaleString('pt-BR')}
      </p>
    </div>
  )
}
