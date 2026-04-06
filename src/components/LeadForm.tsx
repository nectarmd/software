'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import WhatsAppInput from './WhatsAppInput'
import { validateWhatsApp } from '@/lib/whatsapp'

interface UtmParams {
  source?: string
  medium?: string
  campaign?: string
  keyword?: string
  gclid?: string
}

export default function LeadForm({ utm }: { utm: UtmParams }) {
  const router = useRouter()
  const [nome, setNome] = useState('')
  const [whatsapp, setWhatsapp] = useState('')
  const [errors, setErrors] = useState<{ nome?: string; whatsapp?: string }>({})
  const [loading, setLoading] = useState(false)
  const [serverError, setServerError] = useState('')

  function validate() {
    const newErrors: { nome?: string; whatsapp?: string } = {}

    if (!nome.trim()) {
      newErrors.nome = 'Por favor, informe seu nome'
    } else if (nome.trim().length > 100) {
      newErrors.nome = 'Nome muito longo'
    }

    const result = validateWhatsApp(whatsapp)
    if (!result.valid) {
      newErrors.whatsapp = result.error || 'WhatsApp inválido'
    }

    return newErrors
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setServerError('')

    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setLoading(true)

    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nome: nome.trim(),
          whatsapp,
          utm_source: utm.source,
          utm_medium: utm.medium,
          utm_campaign: utm.campaign,
          utm_term: utm.keyword,
          gclid: utm.gclid,
        }),
      })

      if (res.ok) {
        router.replace('/obrigado')
      } else {
        const data = await res.json()
        if (data.errors) {
          setErrors(data.errors)
        } else {
          setServerError(data.error || 'Erro ao enviar. Tente novamente.')
        }
      }
    } catch {
      setServerError('Erro de conexão. Tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      {/* Nome */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Seu nome
        </label>
        <input
          type="text"
          value={nome}
          onChange={(e) => {
            setNome(e.target.value)
            if (errors.nome) setErrors((prev) => ({ ...prev, nome: undefined }))
          }}
          placeholder="João Silva"
          autoComplete="name"
          className={`w-full bg-brand-dark border rounded-xl px-4 py-3.5 text-white placeholder-brand-muted focus:outline-none transition-colors ${
            errors.nome
              ? 'border-red-500 focus:border-red-500'
              : 'border-brand-border focus:border-whatsapp'
          }`}
        />
        {errors.nome && (
          <p className="mt-1.5 text-red-400 text-xs">{errors.nome}</p>
        )}
      </div>

      {/* WhatsApp */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Seu WhatsApp
        </label>
        <WhatsAppInput
          value={whatsapp}
          onChange={(val) => {
            setWhatsapp(val)
            if (errors.whatsapp) setErrors((prev) => ({ ...prev, whatsapp: undefined }))
          }}
          hasError={!!errors.whatsapp}
        />
        {errors.whatsapp && (
          <p className="mt-1.5 text-red-400 text-xs">{errors.whatsapp}</p>
        )}
      </div>

      {serverError && (
        <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
          {serverError}
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-whatsapp hover:bg-whatsapp-dark disabled:opacity-60 text-white font-bold text-lg py-4 rounded-xl transition-colors duration-200 shadow-lg shadow-whatsapp/20 flex items-center justify-center gap-2"
      >
        {loading ? (
          <>
            <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Enviando...
          </>
        ) : (
          <>
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Quero falar com um especialista
          </>
        )}
      </button>

      <p className="text-center text-brand-muted text-xs mt-4">
        Ao enviar, você concorda em receber contato via WhatsApp.
      </p>
    </form>
  )
}
