import PracticeLanding, { practiceMetadata } from '@/components/practice/PracticeLanding'

export const metadata = practiceMetadata('th')

export default function PracticePage() {
  return <PracticeLanding locale="th" />
}
