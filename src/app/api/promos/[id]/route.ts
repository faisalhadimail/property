import { db } from '@/lib/db'
import { NextRequest } from 'next/server'

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const body = await req.json()
    const { badge, title, subtitle } = body

    const promo = await db.promo.update({
      where: { id },
      data: {
        ...(badge !== undefined && { badge }),
        ...(title !== undefined && { title }),
        ...(subtitle !== undefined && { subtitle }),
      },
    })

    return Response.json(promo)
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Gagal mengupdate promo'
    return Response.json({ error: message }, { status: 400 })
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    await db.promo.delete({ where: { id } })
    return Response.json({ success: true })
  } catch {
    return Response.json({ error: 'Gagal menghapus promo' }, { status: 400 })
  }
}
