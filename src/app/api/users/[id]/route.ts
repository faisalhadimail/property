import { db } from '@/lib/db'
import { NextRequest } from 'next/server'

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const body = await req.json()
    const { name, username, password, role } = body

    const user = await db.adminUser.update({
      where: { id },
      data: {
        ...(name !== undefined && { name }),
        ...(username !== undefined && { username }),
        ...(password !== undefined && { password }),
        ...(role !== undefined && { role }),
      },
      select: {
        id: true,
        name: true,
        username: true,
        role: true,
        createdAt: true,
        updatedAt: true,
      },
    })

    return Response.json(user)
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Gagal mengupdate user'
    return Response.json({ error: message }, { status: 400 })
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const userCount = await db.adminUser.count()

    if (userCount <= 1) {
      return Response.json({ error: 'Tidak dapat menghapus user terakhir' }, { status: 400 })
    }

    await db.adminUser.delete({ where: { id } })
    return Response.json({ success: true })
  } catch {
    return Response.json({ error: 'Gagal menghapus user' }, { status: 400 })
  }
}
