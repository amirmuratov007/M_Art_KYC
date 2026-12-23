import { ChapterPage } from '@/components/Chapter'

export default function Page() {
  return (
    <ChapterPage title={title}>
      <p>{description}</p>
    </ChapterPage>
  )
}

const title = "Executive Risk Screening"
const description = "Executive background intelligence and risk screening for sensitive roles."
