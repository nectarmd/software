import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl

  const page = Math.max(1, parseInt(searchParams.get('page') || '1', 10))
  const pageSize = Math.min(100, Math.max(1, parseInt(searchParams.get('pageSize') || '50', 10)))
  const search = searchParams.get('search') || ''

  const where = search
    ? {
        OR: [
          { nome: { contains: search } },
          { whatsapp: { contains: search } },
          { rawWhatsapp: { contains: search } },
        ],
      }
    : {}

  const [leads, total] = await Promise.all([
    prisma.lead.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * pageSize,
      take: pageSize,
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
    }),
    prisma.lead.count({ where }),
  ])

  return NextResponse.json({ leads, total, page, pageSize })
}
