import Chapter from '@/components/Chapter'
import Head from 'next/head'
import Link from 'next/link'
import HeimdallNav from '@/components/HeimdallNav'
import HeimdallFooter from '@/components/HeimdallFooter'
import { ArrowRight, FileCheck2, FileSearch, Network, UserRoundCheck } from 'lucide-react'

const reports = [
  {
    title: 'Проверка контрагента',
    text: 'Решение по авансу, финансы, суды, владельцы, платежный контур и вопросы к документам.',
    href: '/demo-report?type=company',
    icon: FileSearch,
  },
  {
    title: 'Проверка кандидата',
    text: 'Биография, судебный фон, связи, доступ к чувствительным процессам и вопросы для интервью.',
    href: '/demo-report?type=candidate',
    icon: UserRoundCheck,
  },
  {
    title: 'Проверка бенефициаров',
    text: 'Цепочка владения, подтверждение контроля, документы и факты, влияющие на условия сделки.',
    href: '/demo-report?type=ownership',
    icon: Network,
  },
]

export default function SampleReportsPage() {
  return (
    <>
      <Head>
        <title>Примеры справок | HEIMDALL</title>
        <meta name="description" content="Одностраничные демонстрационные справки HEIMDALL по контрагенту, кандидату и бенефициарам." />
        <link rel="canonical" href="https://www.heimdall-group.ru/sample-reports" />
      </Head>
      <main className="min-h-screen overflow-hidden bg-[#111713] text-white">
        <div className="fixed inset-0 pointer-events-none bg-[#111713]" />
        <HeimdallNav language="ru" />

        <section className="chapter-frame">
          <Chapter>
            <div className="inline-flex items-center gap-3 text-sm text-[#F7D784]"><FileCheck2 className="h-4 w-4" /> Формат результата</div>
            <h1 className="mt-7 text-4xl font-semibold leading-tight md:text-6xl">Одностраничная справка для решения</h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-white/64">Вместо длинного массива находок клиент видит решение, четыре категории проверки, факты с источниками и вопросы, которые нужно закрыть до сделки.</p>
          </Chapter>
        </section>

        <section className="relative z-10 mx-auto grid max-w-7xl gap-5 px-5 pb-16 lg:grid-cols-3" aria-label="Примеры справок">
          {reports.map((report, index) => {
            const Icon = report.icon
            return (
              <Link key={report.title} href={report.href} className="report-file group border border-white/15 bg-[#e5e4d8] p-7 text-[#172019] transition hover:border-[#e8d49c]">
                <div className="report-file-top"><Icon className="h-7 w-7" /><span>HEIMDALL / 0{index + 1}</span></div>
                <h2 className="mt-7 text-2xl font-semibold">{report.title}</h2>
                <p className="mt-4 text-sm leading-7 text-[#3e4c40]">{report.text}</p>
                <div className="report-file-lines" aria-hidden="true"><i /><i /><i /></div>
                <div className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#304d36]">Открыть пример <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></div>
              </Link>
            )
          })}
        </section>

        <section className="relative z-10 mx-auto max-w-7xl px-5 pb-24">
          <div className="grid gap-5 border-y border-[#D6A84F]/25 py-10 md:grid-cols-3">
            {[
              ['1', 'Решение', 'Коротко показывает, что делать с платежом, договором или кандидатом.'],
              ['2', 'Факты', 'Отделяет подтвержденные сведения от того, что нужно уточнить.'],
              ['3', 'Следующий шаг', 'Перечисляет документы и вопросы, которые реально меняют решение.'],
            ].map(([number, title, text]) => <div key={number}><div className="text-sm font-semibold text-[#F7D784]">0{number}</div><h2 className="mt-3 text-xl font-semibold">{title}</h2><p className="mt-3 text-sm leading-7 text-white/60">{text}</p></div>)}
          </div>
        </section>
        <HeimdallFooter language="ru" />
      </main>
    </>
  )
}
