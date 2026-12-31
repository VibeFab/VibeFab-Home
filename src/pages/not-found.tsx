import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHeading } from '@/components/page-heading'
import { Button } from '@/components/ui/button'
import { usePageMeta } from '@/hooks/use-page-meta'

export function NotFoundPage() {
  const title = '페이지를 찾을 수 없습니다'
  const description = '주소를 확인하거나 홈에서 원하는 콘텐츠를 찾아보세요.'
  usePageMeta(title, description, true)

  return (
    <div className="site-container page-section">
      <PageHeading title={title} description={description} />
      <Button render={<Link to="/" />} nativeButton={false}><ArrowLeft /> 홈으로</Button>
    </div>
  )
}
