import { db } from '@/lib/db'
import { NextRequest } from 'next/server'

export async function GET() {
  try {
    const promos = await db.promo.findMany({
      orderBy: { id: 'desc' },
    })
    return Response.json(promos)
  } catch {
    return Response.json({ error: 'Gagal mengambil data promo' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { badge, title, subtitle } = body

    if (!title) {
      return Response.json({ error: 'Judul promo wajib diisi' }, { status: 400 })
    }

    const promo = await db.promo.create({
      data: {
        badge: badge || 'PROMO',
        title,
        subtitle: subtitle || '',
      },
    })

    return Response.json(promo)
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Gagal membuat promo'
    return Response.json({ error: message }, { status: 400 })
  }
}
