import PracticeLanding, { practiceMetadata } from '@/components/practice/PracticeLanding'

export const metadata = practiceMetadata('zh-Hant')

export default function PracticePage() {
  return <PracticeLanding locale="zh-Hant" />
}
