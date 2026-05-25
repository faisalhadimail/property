import { db } from '@/lib/db'

export async function GET() {
  try {
    const [agency, seo, propertyTypes, locations, properties, agents, promos] = await Promise.all([
      db.agency.findFirst(),
      db.sEO.findFirst(),
      db.propertyType.findMany({ orderBy: { order: 'asc' } }),
      db.location.findMany({ orderBy: { kabupaten: 'asc' } }),
      db.property.findMany({
        include: { promos: { include: { promo: true } } },
        orderBy: { createdAt: 'desc' },
      }),
      db.agent.findMany({ orderBy: { createdAt: 'desc' } }),
      db.promo.findMany({ orderBy: { id: 'desc' } }),
    ])

    const parsedLocations = locations.map((loc) => ({
      ...loc,
      kecamatan: JSON.parse(loc.kecamatan),
    }))

    const parsedProperties = properties.map((p) => ({
      ...p,
      images: JSON.parse(p.images),
      promos: p.promos.map((pp) => pp.promo),
    }))

    return Response.json({
      agency,
      seo,
      propertyTypes,
      locations: parsedLocations,
      properties: parsedProperties,
      agents,
      promos,
    })
  } catch {
    return Response.json({ error: 'Gagal mengambil data inisialisasi' }, { status: 500 })
  }
}
