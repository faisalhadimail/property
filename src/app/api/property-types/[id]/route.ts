import { db } from '@/lib/db'
import { NextRequest } from 'next/server'

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const body = await req.json()
    const { name, icon, order } = body

    const propertyType = await db.propertyType.update({
      where: { id },
      data: {
        ...(name !== undefined && { name }),
        ...(icon !== undefined && { icon }),
        ...(order !== undefined && { order }),
      },
    })

    return Response.json(propertyType)
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Gagal mengupdate tipe properti'
    return Response.json({ error: message }, { status: 400 })
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    await db.propertyType.delete({ where: { id } })
    return Response.json({ success: true })
  } catch {
    return Response.json({ error: 'Gagal menghapus tipe properti' }, { status: 400 })
  }
}
