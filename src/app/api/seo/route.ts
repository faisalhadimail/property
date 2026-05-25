import { db } from '@/lib/db'
import { NextRequest } from 'next/server'

export async function GET() {
  try {
    const seo = await db.sEO.findFirst()
    return Response.json(seo)
  } catch {
    return Response.json({ error: 'Gagal mengambil data SEO' }, { status: 500 })
  }
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json()
    const { frontendUrl, title, description, keywords, image } = body

    const existing = await db.sEO.findFirst()

    let seo
    if (existing) {
      seo = await db.sEO.update({
        where: { id: existing.id },
        data: {
          ...(frontendUrl !== undefined && { frontendUrl }),
          ...(title !== undefined && { title }),
          ...(description !== undefined && { description }),
          ...(keywords !== undefined && { keywords }),
          ...(image !== undefined && { image }),
        },
      })
    } else {
      seo = await db.sEO.create({
        data: {
          frontendUrl: frontendUrl || '',
          title: title || 'PropertiHub - Temukan Hunian Impian Anda',
          description: description || 'Platform pencarian properti terbaik untuk rumah, apartemen, dan tanah di Indonesia.',
          keywords: keywords || 'properti, rumah, apartemen, jual rumah, beli rumah, propertihub',
          image: image || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
        },
      })
    }

    return Response.json(seo)
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Gagal mengupdate SEO'
    return Response.json({ error: message }, { status: 400 })
  }
}
