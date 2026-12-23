import { ChapterPage } from '@/components/Chapter'

export default function Page() {
  return (
    <ChapterPage title={title}>
      <p>{description}</p>
    </ChapterPage>
  )
}

const title = "Supplier Verification UAE"
const description = "HEIMDALL verifies UAE suppliers, counterparties and beneficial owners."
