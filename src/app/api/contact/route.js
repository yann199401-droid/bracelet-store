import { lanternInquirySourceLabel } from '@/lib/lantern-inquiry-source'
import { catalogInquiryFields } from '@/lib/catalog-inquiry'
import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { sendInquiryNotification } from '@/lib/email'
import bracelets from '@/app/collections/timing/catalog.json'
import lanterns from '@/app/products/lanterns/catalog.json'
import { LANTERN_MINIMUM_QUANTITY, LONG_LANTERN_SIZES, lanternSizeLabel } from '@/lib/lantern-specs'

function field(value, limit) {
  return typeof value === 'string' ? value.trim().slice(0, limit) : ''
}

function productInquiry(body) {
  const bracelet = body.kind === 'bracelet'
  const item = bracelet
    ? bracelets.find(({ id }) => id === body.code)
    : lanterns.find(({ code }) => code === body.code)
  const country = field(body.country, 100)
  const quantity = Number(body.quantity)
  const minimumQuantity = bracelet ? 1 : LANTERN_MINIMUM_QUANTITY
  if (!item || !country || !Number.isInteger(quantity) || quantity < minimumQuantity || quantity > 100000) return null
  const sizeModel = !bracelet && item.shape === 'long' ? field(body.sizeModel, 2) : ''
  const lanternSize = LONG_LANTERN_SIZES.find(({ model }) => String(model) === sizeModel)
  if (sizeModel && !lanternSize) return null

  const size = body.wristSize === 'custom' ? body.customWristSize : body.wristSize
  const wrist = Number(size)
  if (bracelet && size && (!Number.isFinite(wrist) || wrist < 1 || wrist > 100)) return null

  const locale = body.locale === 'en' ? 'en' : 'zh'
  const code = bracelet ? item.id : item.code
  const title = item.name[locale]
  const specs = bracelet
    ? (wrist ? `手围 / Wrist: ${wrist} cm` : '手围 / Wrist: 待确认 / To be confirmed')
    : `尺寸 / Dimensions: ${(lanternSize ? lanternSizeLabel(lanternSize, false) : field(body.dimensions, 100)) || '待确认 / To be confirmed'}`
  return {
    subject: `商品询价 · ${code} · ${title}`,
    message: [
      `款号 / Design: ${code}`,
      `数量 / Quantity: ${quantity}`,
      specs,
      `国家 / Country: ${country}`,
      `邮编 / Postal code: ${field(body.postalCode, 30) || '—'}`,
      !bracelet && `Source / 來源: ${lanternInquirySourceLabel(body.source)}`,
      field(body.message, 1500),
    ].filter(Boolean).join('\n'),
  }
}

export async function POST(request) {
  try {
    const body = await request.json()
    const name = field(body.name, 100)
    const email = field(body.email, 254)
    const fields = body.kind === 'catalog'
      ? catalogInquiryFields(body)
      : ['bracelet', 'lantern'].includes(body.kind)
      ? productInquiry(body)
      : { subject: field(body.subject, 180), message: field(body.message, 3000) }
    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !fields?.subject || !fields.message) {
      return NextResponse.json({ error: '请填写有效的询价信息' }, { status: 400 })
    }

    const record = await prisma.contactMessage.create({ data: { name, email, ...fields }, select: { id: true } })
    const notification = await sendInquiryNotification(record.id).catch(() => ({ sent: false }))
    return NextResponse.json({
      success: true,
      reference: record.id,
      notificationSent: notification.sent,
    }, { status: 201 })
  } catch {
    return NextResponse.json({ error: '发送失败' }, { status: 500 })
  }
}
