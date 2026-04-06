export default function TrustBadges() {
  return (
    <div className="flex flex-wrap justify-center gap-4 md:gap-6">
      <div className="flex items-center gap-2 text-brand-muted text-xs">
        <svg className="w-4 h-4 text-whatsapp shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
        Dados seguros e protegidos
      </div>
      <div className="flex items-center gap-2 text-brand-muted text-xs">
        <svg className="w-4 h-4 text-whatsapp shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        Retorno em até 24 horas
      </div>
      <div className="flex items-center gap-2 text-brand-muted text-xs">
        <svg className="w-4 h-4 text-whatsapp shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        Consultoria 100% gratuita
      </div>
    </div>
  )
}
