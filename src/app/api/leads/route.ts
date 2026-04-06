import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { validateWhatsApp } from '@/lib/whatsapp'

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>

  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Requisição inválida' }, { status: 400 })
  }

  const nome = typeof body.nome === 'string' ? body.nome.trim() : ''
  const whatsapp = typeof body.whatsapp === 'string' ? body.whatsapp : ''

  const errors: Record<string, string> = {}

  if (!nome) {
    errors.nome = 'Por favor, informe seu nome'
  } else if (nome.length > 100) {
    errors.nome = 'Nome muito longo'
  }

  const whatsappResult = validateWhatsApp(whatsapp)
  if (!whatsappResult.valid) {
    errors.whatsapp = whatsappResult.error || 'WhatsApp inválido'
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ errors }, { status: 422 })
  }

  // Rate limiting: max 3 submissions per IP per 10 minutes
  const ip =
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    'unknown'

  const tenMinutesAgo = new Date(Date.now() - 10 * 60 * 1000)
  const recentCount = await prisma.lead.count({
    where: { ipAddress: ip, createdAt: { gte: tenMinutesAgo } },
  })

  if (recentCount >= 3) {
    return NextResponse.json(
      { error: 'Muitas tentativas. Aguarde alguns minutos e tente novamente.' },
      { status: 429 }
    )
  }

  await prisma.lead.create({
    data: {
      nome,
      whatsapp: whatsappResult.canonical,
      rawWhatsapp: whatsapp,
      source: typeof body.utm_source === 'string' ? body.utm_source : null,
      medium: typeof body.utm_medium === 'string' ? body.utm_medium : null,
      campaign: typeof body.utm_campaign === 'string' ? body.utm_campaign : null,
      keyword: typeof body.utm_term === 'string' ? body.utm_term : null,
      gclid: typeof body.gclid === 'string' ? body.gclid : null,
      ipAddress: ip,
      userAgent: request.headers.get('user-agent') || null,
    },
  })

  return NextResponse.json({ success: true }, { status: 201 })
}
