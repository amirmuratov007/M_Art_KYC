import Head from 'next/head'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import Chapter from './Chapter'
import HeimdallNav from './HeimdallNav'
import HeimdallFooter from './HeimdallFooter'
import HeimdallLeadCapture from './HeimdallLeadCapture'
import HeimdallTrustLayer from './HeimdallTrustLayer'

const services = [
  ['Проверка контрагента', 'Counterparty checks', '/proverka-kontragenta', '/counterparty-check-before-deal'],
  ['Проверка кандидата', 'Candidate screening', '/proverka-kandidatov', '/background-check'],
  ['Проверка руководителя', 'Executive screening', '/proverka-kandidata-na-rukovodyashchuyu-dolzhnost', '/executive-background-check-en'],
  ['Проверка поставщика', 'Supplier verification', '/proverka-postavshchika', '/supplier-verification'],
  ['Проверка перед авансом', 'Prepayment checks', '/proverka-kompanii-pered-avansom', '/company-check-before-advance-payment'],
  ['Внутренние расследования', 'Internal investigations', '/internal-investigations', '/internal-investigations-en']
]

const resources = [
  ['Журнал', 'Journal', '/journal', '/journal-en'],
  ['Кейсы', 'Case studies', '/cases', '/cases-en'],
  ['Примеры отчётов', 'Sample reports', '/sample-reports', '/sample-reports-en'],
  ['Канал HEIMDALL в Telegram', 'HEIMDALL on Telegram (Russian)', 'https://t.me/heimdall_risk', 'https://t.me/heimdall_risk']
]

export default function ChapterGuide({ language, publications = false }) {
  const ru = language === 'ru'
  const title = publications ? (ru ? 'Публикации HEIMDALL' : 'HEIMDALL publications') : (ru ? 'Направления проверок' : 'Types of investigation')
  const rows = publications ? resources : services
  return (
    <main>
      <Head><title>{title} | HEIMDALL</title></Head>
      <HeimdallNav language={language} />
      <Chapter>
        <div>HEIMDALL</div>
        <h1>{title}</h1>
        <p>{publications
          ? (ru ? 'Разбираем сделки, найм и корпоративные конфликты на примерах. В журнале публикуем подробные материалы, в канале обсуждаем свежие новости.' : 'Explore detailed investigations in our journal, browse case studies or follow our Russian-language news channel.')
          : (ru ? 'Выберите, с кем предстоит работать. На странице каждой услуги указано, что мы изучим и какие выводы войдут в отчёт.' : 'Choose the subject of your review to see what we examine and what the report covers.')}</p>
      </Chapter>
      <div className="intelligence-services">
        <div className="py-12">
          {rows.map(([name, en, href, english], index) => (
            <Link key={href} href={ru ? href : english} className="intelligence-service-row">
              <span>0{index + 1}</span><h2 className="text-2xl">{ru ? name : en}</h2><ArrowUpRight />
            </Link>
          ))}
        </div>
      </div>
      <HeimdallTrustLayer language={language} />
      <HeimdallLeadCapture language={language} />
      <HeimdallFooter language={language} />
    </main>
  )
}
