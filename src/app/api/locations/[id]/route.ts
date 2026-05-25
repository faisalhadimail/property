import { db } from '@/lib/db'
import { NextRequest } from 'next/server'

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const body = await req.json()
    const { kabupaten, kecamatan } = body

    const location = await db.location.update({
      where: { id },
      data: {
        ...(kabupaten !== undefined && { kabupaten }),
        ...(kecamatan !== undefined && { kecamatan: JSON.stringify(kecamatan) }),
      },
    })

    return Response.json({
      ...location,
      kecamatan: JSON.parse(location.kecamatan),
    })
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Gagal mengupdate lokasi'
    return Response.json({ error: message }, { status: 400 })
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    await db.location.delete({ where: { id } })
    return Response.json({ success: true })
  } catch {
    return Response.json({ error: 'Gagal menghapus lokasi' }, { status: 400 })
  }
}
