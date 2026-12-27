import { NextResponse } from 'next/server'
import { archivedIds, qualification, withLeadSettings } from '@/lib/lead-stats'
import prisma from '@/lib/prisma'
import { requireAdmin } from '@/lib/admin-auth'

export const dynamic = 'force-dynamic'

export async function GET(request) {
  const auth = requireAdmin(request)
  if (!auth) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { searchParams } = new URL(request.url)
  const search = searchParams.get('search')?.trim() || ''
  const isRead = searchParams.get('isRead') // 'true', 'false', or null (all)
  const page = parseInt(searchParams.get('page') || '1')
  const pageSize = 20

  const archived = searchParams.get('archived') === 'true'
  const ids = await withLeadSettings(archivedIds)
  const where = { AND: [{ id: archived ? { in: ids } : { notIn: ids } }] }

  const reference = /^(?:MyZenBeads\s*新询价\s*)?#?(\d{1,10})$/i.exec(search)
  if (reference && Number(reference[1]) <= 2147483647) {
    where.id = Number(reference[1])
  } else if (search) {
    where.OR = [
      { name: { contains: search, mode: 'insensitive' } },
      { email: { contains: search, mode: 'insensitive' } },
      { subject: { contains: search, mode: 'insensitive' } },
    ]
  }

  if (isRead === 'true') where.isRead = true
  else if (isRead === 'false') where.isRead = false

  const [inquiries, total] = await Promise.all([
    prisma.contactMessage.findMany({
      where,
      orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    prisma.contactMessage.count({ where }),
  ])

  const flags = await withLeadSettings(() => qualification(inquiries.map(i => i.id)))
    .catch(error => {
      console.error('Inquiry qualification unavailable', error.code || error.name)
      return null
    })
  return NextResponse.json({
    inquiries: inquiries.map(i=>({...i,archived,qualified:flags?.has(i.id) ?? null})),
    total,
    page,
    pageSize,
    totalPages: Math.ceil(total / pageSize),
  }, { headers: { 'Cache-Control': 'private, no-store' } })
}
