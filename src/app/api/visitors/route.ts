import { db } from '@/lib/db'
import { NextRequest } from 'next/server'

export async function GET() {
  try {
    const visitors = await db.visitor.findMany({
      orderBy: { createdAt: 'desc' },
    })
    return Response.json(visitors)
  } catch {
    return Response.json({ error: 'Gagal mengambil data pengunjung' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, phone, type, building, location, dp, promo, status } = body

    const today = new Date().toISOString().split('T')[0]

    const visitor = await db.visitor.create({
      data: {
        date: today,
        name: name || '',
        phone: phone || '',
        type: type || '',
        building: building || '',
        location: location || '',
        dp: dp || '',
        promo: promo || '',
        status: status || 'Baru',
      },
    })

    return Response.json(visitor)
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Gagal membuat pengunjung'
    return Response.json({ error: message }, { status: 400 })
  }
}
