import IncenseGuide, { incenseGuideMetadata } from '@/components/practice/IncenseGuide'

export const metadata = incenseGuideMetadata('zh-CN')

export default function Page() {
  return <IncenseGuide lang="zh-CN" />
}
