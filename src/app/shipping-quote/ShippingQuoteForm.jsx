'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import PracticeInquiry from '@/components/practice/PracticeInquiry'
import { useCart } from '@/lib/CartContext'

export default function ShippingQuoteForm() {
  const { items } = useCart()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])

  if (!ready) return <p role="status">Loading cart…</p>
  if (!items.length) return <p>Your cart is empty. <Link href="/products" className="timing-link">Browse products</Link> or <Link href="/en/about#contact" className="timing-link">contact us about a specific style</Link>.</p>

  return (
    <div className="timing-card p-5">
      <h2 className="text-xl">Items included in your request</h2>
      <ul className="mb-6 mt-3 space-y-2 text-sm">
        {items.map(({ id, name, quantity }) => <li key={id}>{name} × {quantity}</li>)}
      </ul>
      <PracticeInquiry locale="en" shippingItems={items.map(({ id, quantity }) => ({ id, quantity }))} />
    </div>
  )
}
