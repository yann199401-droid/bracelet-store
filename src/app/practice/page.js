import PracticeLanding, { practiceMetadata } from '@/components/practice/PracticeLanding'

export const metadata = practiceMetadata('zh')

export default function PracticePage() {
  return <PracticeLanding locale="zh" />
}
