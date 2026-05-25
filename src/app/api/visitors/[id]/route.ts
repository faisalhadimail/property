import { db } from '@/lib/db'
import { NextRequest } from 'next/server'

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const body = await req.json()
    const { name, phone, type, building, location, dp, promo, status } = body

    const visitor = await db.visitor.update({
      where: { id },
      data: {
        ...(name !== undefined && { name }),
        ...(phone !== undefined && { phone }),
        ...(type !== undefined && { type }),
        ...(building !== undefined && { building }),
        ...(location !== undefined && { location }),
        ...(dp !== undefined && { dp }),
        ...(promo !== undefined && { promo }),
        ...(status !== undefined && { status }),
      },
    })

    return Response.json(visitor)
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Gagal mengupdate pengunjung'
    return Response.json({ error: message }, { status: 400 })
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    await db.visitor.delete({ where: { id } })
    return Response.json({ success: true })
  } catch {
    return Response.json({ error: 'Gagal menghapus pengunjung' }, { status: 400 })
  }
}
