import { db } from '@/lib/db'
import { NextRequest } from 'next/server'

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

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const property = await db.property.findUnique({
      where: { id },
      include: { promos: { include: { promo: true } } },
    })

    if (!property) {
      return Response.json({ error: 'Properti tidak ditemukan' }, { status: 404 })
    }

    return Response.json({
      ...property,
      images: JSON.parse(property.images),
      promos: property.promos.map((pp) => pp.promo),
    })
  } catch {
    return Response.json({ error: 'Gagal mengambil data properti' }, { status: 500 })
  }
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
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

    // If auto SEO, regenerate from current/new data
    const existing = await db.property.findUnique({ where: { id } })
    const isAutoSeo = seoAuto !== false
    const useTitle = title || existing?.title || ''
    const useKabupaten = kabupaten || existing?.kabupaten || ''
    const useKecamatan = kecamatan !== undefined ? kecamatan : (existing?.kecamatan || '')
    const useType = type || existing?.type || ''
    const usePrice = price !== undefined ? price : (existing?.price || 0)
    const useBuildingType = buildingType !== undefined ? buildingType : (existing?.buildingType || '')

    const finalSeoTitle = isAutoSeo ? autoSeoTitle(useTitle, useKabupaten, useType, usePrice) : (seoTitle !== undefined ? seoTitle : existing?.seoTitle)
    const finalSeoDesc = isAutoSeo ? autoSeoDesc(useTitle, useKabupaten, useKecamatan, useType, usePrice, useBuildingType) : (seoDesc !== undefined ? seoDesc : existing?.seoDesc)
    const finalSeoKeywords = isAutoSeo ? autoSeoKeywords(useTitle, useKabupaten, useKecamatan, useType) : (seoKeywords !== undefined ? seoKeywords : existing?.seoKeywords)

    const property = await db.property.update({
      where: { id },
      data: {
        ...(title !== undefined && { title }),
        ...(price !== undefined && { price: Number(price) }),
        ...(dp !== undefined && { dp: Number(dp) }),
        ...(allInCost !== undefined && { allInCost: Number(allInCost) }),
        ...(kabupaten !== undefined && { kabupaten }),
        ...(kecamatan !== undefined && { kecamatan }),
        ...(type !== undefined && { type }),
        ...(buildingType !== undefined && { buildingType }),
        ...(description !== undefined && { description }),
        ...(images !== undefined && { images: JSON.stringify(images) }),
        ...(brochure !== undefined && { brochure }),
        ...(permalink !== undefined && { permalink }),
        seoTitle: finalSeoTitle || '',
        seoDesc: finalSeoDesc || '',
        seoKeywords: finalSeoKeywords || '',
        seoAuto: isAutoSeo,
        ...(promoIds !== undefined && {
          promos: {
            deleteMany: {},
            create: promoIds.map((promoId: string) => ({ promoId })),
          },
        }),
      },
      include: { promos: { include: { promo: true } } },
    })

    return Response.json({
      ...property,
      images: JSON.parse(property.images),
      promos: property.promos.map((pp) => pp.promo),
    })
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Gagal mengupdate properti'
    return Response.json({ error: message }, { status: 400 })
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    await db.property.delete({ where: { id } })
    return Response.json({ success: true })
  } catch {
    return Response.json({ error: 'Gagal menghapus properti' }, { status: 400 })
  }
}
