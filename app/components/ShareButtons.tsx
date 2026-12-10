import { ShareBar } from '@/app/components/ds/ShareBar'

export default function ShareButtons({
  title,
  url,
  ogImage,
}: {
  title: string
  url: string
  ogImage?: string
}) {
  return <ShareBar title={title} url={url} ogImage={ogImage} />
}
