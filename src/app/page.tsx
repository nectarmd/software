import { Metadata } from 'next'
import LeadForm from '@/components/LeadForm'
import TrustBadges from '@/components/TrustBadges'

export const metadata: Metadata = {
  title: 'Nectar Marketing Digital — Fale com um especialista agora',
  description:
    'Aumente suas vendas com marketing digital estratégico. Preencha o formulário e receba uma consultoria gratuita.',
}

interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

export default async function HomePage({ searchParams }: PageProps) {
  const params = await searchParams
  const utm = {
    source: typeof params.utm_source === 'string' ? params.utm_source : undefined,
    medium: typeof params.utm_medium === 'string' ? params.utm_medium : undefined,
    campaign: typeof params.utm_campaign === 'string' ? params.utm_campaign : undefined,
    keyword: typeof params.utm_term === 'string' ? params.utm_term : undefined,
    gclid: typeof params.gclid === 'string' ? params.gclid : undefined,
  }

  return (
    <main className="min-h-screen bg-brand-dark flex flex-col">
      {/* Header */}
      <header className="w-full px-4 py-5 flex justify-center border-b border-brand-border">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-whatsapp flex items-center justify-center">
            <span className="text-white font-bold text-sm">N</span>
          </div>
          <span className="text-white font-semibold text-lg tracking-tight">
            Nectar Marketing Digital
          </span>
        </div>
      </header>

      {/* Hero */}
      <section className="flex-1 flex flex-col items-center justify-center px-4 py-12 md:py-20">
        <div className="w-full max-w-lg">
          {/* Badge */}
          <div className="flex justify-center mb-6">
            <span className="inline-flex items-center gap-2 bg-whatsapp/10 border border-whatsapp/30 text-whatsapp text-xs font-semibold px-4 py-1.5 rounded-full uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-whatsapp animate-pulse" />
              Consultoria Gratuita
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-3xl md:text-4xl font-extrabold text-white text-center leading-tight mb-4 text-balance">
            Mais clientes para o seu negócio com{' '}
            <span className="text-whatsapp">Google Ads</span>
          </h1>

          <p className="text-gray-400 text-center text-base md:text-lg mb-10 leading-relaxed">
            Fale agora com um especialista e descubra como atrair clientes
            qualificados todos os dias.
          </p>

          {/* Form Card */}
          <div className="bg-brand-card border border-brand-border rounded-2xl p-6 md:p-8 shadow-2xl">
            <p className="text-white font-semibold text-lg mb-6 text-center">
              Preencha e entraremos em contato
            </p>
            <LeadForm utm={utm} />
          </div>

          {/* Trust Badges */}
          <div className="mt-8">
            <TrustBadges />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center text-brand-muted text-xs py-6 border-t border-brand-border px-4">
        © {new Date().getFullYear()} Nectar Marketing Digital. Todos os direitos reservados.
      </footer>
    </main>
  )
}
