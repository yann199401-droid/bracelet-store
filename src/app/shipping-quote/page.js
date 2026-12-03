import ShippingQuoteForm from './ShippingQuoteForm'

export const metadata = {
  title: 'Request a shipping quote',
  robots: { index: false, follow: true },
}

export default function ShippingQuotePage() {
  return (
    <div className="timing-page">
      <div className="timing-shell max-w-3xl py-12">
        <h1 className="timing-heading">Request a shipping quote</h1>
        <p className="mb-6 text-stone-700">Share your delivery destination and we’ll confirm the actual shipping cost before payment.</p>
        <ShippingQuoteForm />
      </div>
    </div>
  )
}
