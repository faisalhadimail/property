import { db } from '@/lib/db'
import { NextRequest } from 'next/server'

export async function GET() {
  try {
    const locations = await db.location.findMany({
      orderBy: { kabupaten: 'asc' },
    })

    const parsed = locations.map((loc) => ({
      ...loc,
      kecamatan: JSON.parse(loc.kecamatan),
    }))

    return Response.json(parsed)
  } catch {
    return Response.json({ error: 'Gagal mengambil data lokasi' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { kabupaten, kecamatan } = body

    if (!kabupaten) {
      return Response.json({ error: 'Kabupaten wajib diisi' }, { status: 400 })
    }

    const location = await db.location.create({
      data: {
        kabupaten,
        kecamatan: JSON.stringify(kecamatan || []),
      },
    })

    return Response.json({
      ...location,
      kecamatan: JSON.parse(location.kecamatan),
    })
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Gagal membuat lokasi'
    return Response.json({ error: message }, { status: 400 })
  }
}
