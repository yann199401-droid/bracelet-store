import IncenseGuide, { incenseGuideMetadata } from '@/components/practice/IncenseGuide'

export const metadata = incenseGuideMetadata('en')

export default function Page() {
  return <IncenseGuide lang="en" />
}
