import { verifiedVisit } from '@/lib/visit-receipt.mjs'
import { channels } from '@/lib/channels.mjs'
import standardCatalog from '@/lib/standard-catalog.json'
import { standardInquiry } from '@/lib/standard-inquiry.mjs'
import { tradeCopy, tradePaths } from '@/lib/trade-locales'
import { sampleFields, styles } from '@/lib/sample-styles'
import { regionalInquiry } from '@/lib/regional-catalog'
import { traditional } from '@/lib/traditional'
import { lanternInquirySourceLabel } from '@/lib/lantern-inquiry-source'
import { catalogInquiryFields } from '@/lib/catalog-inquiry'
import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { sendInquiryNotification, sendInquiryReceipt } from '@/lib/email'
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
    receipt: { items: [{ name: traditional(title, body.locale), count: quantity }], destination: country },
    subject: `商品询价 · ${code} · ${title}`,
    message: [
      `款号 / Design: ${code}`,
      `数量 / Quantity: ${quantity}`,
      specs,
      `国家 / Country: ${country}`,
      `邮编 / Postal code: ${field(body.postalCode, 30) || '—'}`,
      bracelet && body.source === '/blog/topics/beads' && 'Source: Bead topic',
      bracelet && ['/wholesale/temples','/wholesale/meditation-centers'].includes(body.source) && 'Source page: '+body.source,
      bracelet && body.source === '/wholesale' && 'Source: Wholesale landing page',
      !bracelet && `Source / 來源: ${lanternInquirySourceLabel(body.source)}`,
      field(body.message, 1500),
    ].filter(Boolean).join('\n'),
  }
}

async function shippingInquiry(body) {
  if (!Array.isArray(body.items) || !body.items.length || body.items.length > 20) return null
  const country = field(body.country, 100)
  const postalCode = field(body.postalCode, 30)
  const lines = body.items.map((line) => ({ id: Number(line?.id), count: Number(line?.quantity) }))
  if (!country || lines.some(({ id, count }) =>
    !Number.isSafeInteger(id) || id < 1 || id > 2147483647 || !Number.isInteger(count) || count < 1 || count > 100000)) return null

  const products = await prisma.product.findMany({
    where: { id: { in: lines.map(({ id }) => id) } },
    select: { id: true, sku: true, name: true },
  })
  const items = lines.map(({ id, count }) => {
    const product = products.find((candidate) => candidate.id === id)
    return { name: product ? `${product.name} (${product.sku})` : `Product #${id}`, count }
  })
  return {
    subject: 'Shipping quote request',
    message: [
      ...items.map(({ name, count }) => `${name} × ${count}`),
      `Delivery country or region: ${country}`,
      postalCode && `Postal code: ${postalCode}`,
      field(body.message, 1500),
    ].filter(Boolean).join('\n'),
    receipt: { items, destination: country },
  }
}

async function acknowledge(record, email, locale, receipt) {
  // An inquiry is still accepted if a duplicate receipt is suppressed or mail is unavailable.
  const previous = await prisma.contactMessage.count({
    where: {
      email: { equals: email, mode: 'insensitive' },
      id: { lt: record.id },
      createdAt: { gte: new Date(Date.now() - 10 * 60 * 1000) },
    },
  })
  if (previous) return { sent: false }

  return sendInquiryReceipt({ reference: record.id, email, locale, ...receipt })
}

export async function POST(request) {
  try {
    const body = await request.json()
    const name = field(body.name, 100)
    const email = field(body.email, 254)
    if (!name || !/^[A-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(email)) {
      return NextResponse.json({ error: '请填写有效的询价信息' }, { status: 400 })
    }
    const fields = body.kind === 'standard-lantern' ? standardInquiry(standardCatalog, body)
      : body.kind === 'incense' ? sampleFields(body) : body.kind === 'regional' ? regionalInquiry(body)
      : body.kind === 'shipping'
      ? await shippingInquiry(body)
      : body.kind === 'catalog'
      ? catalogInquiryFields(body)
      : ['bracelet', 'lantern'].includes(body.kind)
      ? productInquiry(body)
      : { subject: field(body.subject, 180), message: field(body.message, 3000) }
    if (!fields?.subject || !fields.message) {
      return NextResponse.json({ error: '请填写有效的询价信息' }, { status: 400 })
    }

    if (body.kind === 'incense' && ['de','fr'].includes(body.locale) && body.source === tradePaths[body.locale]) {
      const copy = tradeCopy[body.locale]
      const postal = field(body.postalCode,20).replace(/[\r\n]/g, ' ')
      fields.message = fields.message.replace('Source page: /samples', 'Source page: ' + tradePaths[body.locale] +
        (postal ? '\nPostal code: ' + postal : ''))
      fields.receipt.items = body.items.map(({id,count}) => ({
        name: copy.models[styles.findIndex(style => style[0] === id)][0], count,
      }))
    }
    const { receipt, ...message } = fields
    const visit=verifiedVisit(body.visitReceipt,body.channel)
    if (channels.includes(body.channel)) {
      const counted = visit ? 'Visit counted\n' : ''
      message.message = 'Tagged visit: '+body.channel+'\n'+counted+message.message
    } else if (message.message.startsWith('Tagged visit:')) {
      message.message = 'Message: '+message.message
    }
    const record = await prisma.contactMessage.create({ data: { name, email, ...message }, select: { id: true } })
    // Store the anonymous association separately from customer-visible messages.
    // Failure to persist attribution must not trigger a duplicate submission.
    if (visit) await prisma.siteSetting.create({
      data:{key:'leadVisit:'+record.id,value:visit}
    }).catch(()=>console.warn('lead_visit_unavailable'))
    if (body.kind === 'standard-lantern') {
      console.info('inquiry_saved', {kind:body.kind, locale:body.locale, sku:body.sku})
    }
    if (['bracelet', 'lantern', 'catalog'].includes(body.kind)) {
      const source = ['/guides/japanese-flower-lanterns', '/wholesale', '/wholesale/temples', '/wholesale/meditation-centers', '/wholesale/yoga-studios', '/wholesale/restaurants', '/blog/topics/beads', '/blog/topics/incense', '/blog/topics/singing-bowls', '/blog/topics/restaurant-lanterns'].includes(body.source) ? body.source : 'other'
      console.info('inquiry_saved', { kind: body.kind, source })
    }
    const [notification, confirmation] = await Promise.all([
      sendInquiryNotification(record.id).catch(() => ({ sent: false })),
      acknowledge(record, email, body.locale, receipt).catch(() => ({ sent: false })),
    ])
    return NextResponse.json({
      success: true,
      reference: record.id,
      notificationSent: notification.sent,
      receiptSent: confirmation.sent,
    }, { status: 201 })
  } catch {
    return NextResponse.json({ error: '发送失败' }, { status: 500 })
  }
}
