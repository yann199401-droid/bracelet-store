import PracticeLanding, { practiceMetadata } from '@/components/practice/PracticeLanding'

export const metadata = practiceMetadata('en')

export default function PracticePage() {
  return <PracticeLanding locale="en" />
}
