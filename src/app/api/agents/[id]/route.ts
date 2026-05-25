import { db } from '@/lib/db'
import { NextRequest } from 'next/server'

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const body = await req.json()
    const { name, role, phone, image } = body

    const agent = await db.agent.update({
      where: { id },
      data: {
        ...(name !== undefined && { name }),
        ...(role !== undefined && { role }),
        ...(phone !== undefined && { phone }),
        ...(image !== undefined && { image }),
      },
    })

    return Response.json(agent)
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Gagal mengupdate agen'
    return Response.json({ error: message }, { status: 400 })
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    await db.agent.delete({ where: { id } })
    return Response.json({ success: true })
  } catch {
    return Response.json({ error: 'Gagal menghapus agen' }, { status: 400 })
  }
}
