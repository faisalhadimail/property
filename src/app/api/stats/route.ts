import { db } from '@/lib/db'

export async function GET() {
  try {
    const [properties, visitors, agents, promos] = await Promise.all([
      db.property.count(),
      db.visitor.count(),
      db.agent.count(),
      db.promo.count(),
    ])

    // Get visitor counts for last 7 days
    const weeklyLeads: number[] = []
    for (let i = 6; i >= 0; i--) {
      const date = new Date()
      date.setDate(date.getDate() - i)
      const dateStr = date.toISOString().split('T')[0]
      const count = await db.visitor.count({
        where: { date: dateStr },
      })
      weeklyLeads.push(count)
    }

    return Response.json({
      properties,
      visitors,
      agents,
      promos,
      weeklyLeads,
    })
  } catch {
    return Response.json({ error: 'Gagal mengambil data statistik' }, { status: 500 })
  }
}
