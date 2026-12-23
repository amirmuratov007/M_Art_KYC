import { ChapterPage } from '@/components/Chapter'

export default function Page() {
  return (
    <ChapterPage title={title}>
      <p>{description}</p>
    </ChapterPage>
  )
}

const title = "Проверка контрагента в Армении"
const description = "HEIMDALL проводит due diligence армянских компаний и партнеров."
