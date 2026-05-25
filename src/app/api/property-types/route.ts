import { db } from '@/lib/db'
import { NextRequest } from 'next/server'

export async function GET() {
  try {
    const propertyTypes = await db.propertyType.findMany({
      orderBy: { order: 'asc' },
    })
    return Response.json(propertyTypes)
  } catch {
    return Response.json({ error: 'Gagal mengambil data tipe properti' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, icon, order } = body

    if (!name) {
      return Response.json({ error: 'Nama tipe wajib diisi' }, { status: 400 })
    }

    const propertyType = await db.propertyType.create({
      data: {
        name,
        icon: icon || 'home',
        order: order ?? 0,
      },
    })

    return Response.json(propertyType)
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Gagal membuat tipe properti'
    return Response.json({ error: message }, { status: 400 })
  }
}
