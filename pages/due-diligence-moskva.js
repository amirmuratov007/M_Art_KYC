import { ChapterPage } from '@/components/Chapter'
import Link from 'next/link'

export default function Moscow() {
  return <ChapterPage title="Комплексная проверка бизнеса в Москве">
    <p>Перед покупкой компании проверим её владельцев, долги, судебные споры и обязательства по договорам.</p>
    <Link href="/due-diligence-russia">Состав проверки</Link>
  </ChapterPage>
}
