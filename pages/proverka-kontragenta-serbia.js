import { ChapterPage } from '@/components/Chapter'

export default function Page() {
  return (
    <ChapterPage title={title}>
      <p>{description}</p>
    </ChapterPage>
  )
}

const title = "Проверка контрагента в Сербии"
const description = "HEIMDALL проверяет сербские компании, поставщиков и бенефициаров перед международными сделками."
