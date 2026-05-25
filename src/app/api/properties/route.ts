import { db } from '@/lib/db'
import { NextRequest } from 'next/server'

function generatePermalink(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

function autoSeoTitle(title: string, kabupaten: string, type: string, price: number): string {
  const priceStr = price >= 1000000000 ? `${(price / 1000000000).toFixed(1).replace('.0', '')} Miliar` : `${Math.round(price / 1000000)} Juta`
  return `${title} - ${type} di ${kabupaten} ${priceStr}`
}

function autoSeoDesc(title: string, kabupaten: string, kecamatan: string, type: string, price: number, buildingType: string): string {
  const priceStr = new Intl.NumberFormat('id-ID').format(Math.round(price))
  const loc = kecamatan ? `${kecamatan}, ${kabupaten}` : kabupaten
  const building = buildingType ? ` tipe ${buildingType}` : ''
  return `Dijual ${type.toLowerCase()}${building} ${title} di ${loc}. Harga ${priceStr}. Temukan penawaran terbaik hanya di PropertiHub.`
}

function autoSeoKeywords(title: string, kabupaten: string, kecamatan: string, type: string): string {
  const loc = kecamatan ? `${kecamatan}` : kabupaten
  const words = title.toLowerCase().split(' ').filter(w => w.length > 3).slice(0, 3)
  return `${words.join(', ')}, ${type.toLowerCase()} ${loc.toLowerCase()}, ${type.toLowerCase()} ${kabupaten.toLowerCase()}, properti ${kabupaten.toLowerCase()}, dijual ${type.toLowerCase()} ${loc.toLowerCase()}, propertihub`
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const type = searchParams.get('type') || undefined
    const kabupaten = searchParams.get('kabupaten') || undefined
    const kecamatan = searchParams.get('kecamatan') || undefined

    const where: Record<string, unknown> = {}
    if (type) where.type = type
    if (kabupaten) where.kabupaten = kabupaten
    if (kecamatan) where.kecamatan = kecamatan

    const properties = await db.property.findMany({
      where: Object.keys(where).length > 0 ? where : undefined,
      include: { promos: { include: { promo: true } } },
      orderBy: { createdAt: 'desc' },
    })

    const parsed = properties.map((p) => ({
      ...p,
      images: JSON.parse(p.images),
      promos: p.promos.map((pp) => pp.promo),
    }))

    return Response.json(parsed)
  } catch {
    return Response.json({ error: 'Gagal mengambil data properti' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const {
      title,
      price,
      dp,
      allInCost,
      kabupaten,
      kecamatan,
      type,
      buildingType,
      description,
      images,
      brochure,
      permalink,
      seoTitle,
      seoDesc,
      seoKeywords,
      seoAuto,
      promoIds,
    } = body

    if (!title || price === undefined || !kabupaten || !type) {
      return Response.json({ error: 'Field wajib: title, price, kabupaten, type' }, { status: 400 })
    }

    const finalPermalink = permalink?.trim()
      ? permalink.trim()
      : generatePermalink(title)

    const isAutoSeo = seoAuto !== false
    const finalSeoTitle = isAutoSeo ? autoSeoTitle(title, kabupaten, type, price) : (seoTitle || '')
    const finalSeoDesc = isAutoSeo ? autoSeoDesc(title, kabupaten, kecamatan || '', type, price, buildingType || '') : (seoDesc || '')
    const finalSeoKeywords = isAutoSeo ? autoSeoKeywords(title, kabupaten, kecamatan || '', type) : (seoKeywords || '')

    const property = await db.property.create({
      data: {
        title,
        price: Number(price),
        dp: Number(dp || 0),
        allInCost: Number(allInCost || 0),
        kabupaten,
        kecamatan: kecamatan || '',
        type,
        buildingType: buildingType || '',
        description: description || '',
        images: JSON.stringify(images || []),
        brochure: brochure || '',
        permalink: finalPermalink,
        seoTitle: finalSeoTitle,
        seoDesc: finalSeoDesc,
        seoKeywords: finalSeoKeywords,
        seoAuto: isAutoSeo,
        promos: promoIds?.length
          ? {
              create: promoIds.map((promoId: string) => ({ promoId })),
            }
          : undefined,
      },
      include: { promos: { include: { promo: true } } },
    })

    return Response.json({
      ...property,
      images: JSON.parse(property.images),
      promos: property.promos.map((pp) => pp.promo),
    })
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Gagal membuat properti'
    return Response.json({ error: message }, { status: 400 })
  }
}
