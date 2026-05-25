import { db } from '@/lib/db'
import { NextRequest } from 'next/server'

export async function GET() {
  try {
    const agency = await db.agency.findFirst()
    return Response.json(agency)
  } catch {
    return Response.json({ error: 'Gagal mengambil data agensi' }, { status: 500 })
  }
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, phone, address, kprInterest } = body

    const existing = await db.agency.findFirst()

    let agency
    if (existing) {
      agency = await db.agency.update({
        where: { id: existing.id },
        data: {
          ...(name !== undefined && { name }),
          ...(phone !== undefined && { phone }),
          ...(address !== undefined && { address }),
          ...(kprInterest !== undefined && { kprInterest: Number(kprInterest) }),
        },
      })
    } else {
      agency = await db.agency.create({
        data: {
          name: name || 'PropertiHub',
          phone: phone || '',
          address: address || '',
          kprInterest: kprInterest !== undefined ? Number(kprInterest) : 5.5,
        },
      })
    }

    return Response.json(agency)
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Gagal mengupdate agensi'
    return Response.json({ error: message }, { status: 400 })
  }
}
