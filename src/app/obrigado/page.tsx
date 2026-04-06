import type { Metadata } from 'next'
import Link from 'next/link'
import ConversionScript from '@/components/ConversionScript'

export const metadata: Metadata = {
  title: 'Obrigado! — Nectar Marketing Digital',
  robots: 'noindex, nofollow',
}

const WHATSAPP_NUMBER = '553131918498'
const WHATSAPP_MESSAGE = encodeURIComponent(
  'Olá! Acabei de preencher o formulário e gostaria de saber mais sobre os serviços da Nectar Marketing Digital.'
)

export default function ObrigadoPage() {
  return (
    <main className="min-h-screen bg-brand-dark flex flex-col items-center justify-center px-4">
      <ConversionScript />

      <div className="w-full max-w-md text-center">
        {/* Success Icon */}
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 rounded-full bg-whatsapp/10 border-2 border-whatsapp flex items-center justify-center">
            <svg
              className="w-10 h-10 text-whatsapp"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>

        <h1 className="text-3xl font-extrabold text-white mb-3">
          Recebemos seu contato!
        </h1>
        <p className="text-gray-400 text-base mb-8 leading-relaxed">
          Nossa equipe entrará em contato em breve pelo WhatsApp. Se preferir,
          clique abaixo para falar agora mesmo.
        </p>

        {/* WhatsApp CTA */}
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-3 w-full bg-whatsapp hover:bg-whatsapp-dark text-white font-bold text-lg py-4 px-8 rounded-xl transition-colors duration-200 shadow-lg shadow-whatsapp/20"
        >
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
          Falar no WhatsApp agora
        </a>

        <p className="mt-6 text-brand-muted text-sm">
          <Link href="/" className="hover:text-white transition-colors">
            ← Voltar para o início
          </Link>
        </p>
      </div>
    </main>
  )
}
