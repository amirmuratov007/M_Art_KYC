import { ChapterPage } from '@/components/Chapter'
import Link from 'next/link'

export default function Management() {
  return <ChapterPage title="Проверка руководителей">
    <p>Перед назначением сверим опыт кандидата, его связи с поставщиками и участие в других компаниях.</p>
    <Link href="/proverka-kandidata-na-rukovodyashchuyu-dolzhnost">Как проходит проверка</Link>
  </ChapterPage>
}
