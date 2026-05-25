import { db } from '@/lib/db'
import { NextRequest } from 'next/server'

export async function GET() {
  try {
    const users = await db.adminUser.findMany({
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        name: true,
        username: true,
        role: true,
        createdAt: true,
        updatedAt: true,
      },
    })
    return Response.json(users)
  } catch {
    return Response.json({ error: 'Gagal mengambil data user' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, username, password, role } = body

    if (!username || !password) {
      return Response.json({ error: 'Username dan password wajib diisi' }, { status: 400 })
    }

    const user = await db.adminUser.create({
      data: {
        name: name || '',
        username,
        password,
        role: role || 'admin',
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
    const message = error instanceof Error ? error.message : 'Gagal membuat user'
    return Response.json({ error: message }, { status: 400 })
  }
}
