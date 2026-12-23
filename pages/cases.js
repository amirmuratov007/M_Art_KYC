import Chapter from '@/components/Chapter'
import Head from 'next/head'
import Link from 'next/link'
import HeimdallNav from '@/components/HeimdallNav'
import HeimdallFooter from '@/components/HeimdallFooter'
import { caseStudies } from '@/data/caseStudies'
import { ArrowRight, FileSearch, Network } from 'lucide-react'

const filters = ['Поставщики', 'Контрагенты', 'Закупки', 'Кандидаты', 'Бенефициары', 'AML / KYC', 'Due Diligence']

export default function CasesPage() {
  return (
    <>
      <Head>
        <title>Кейсы корпоративной разведки | HEIMDALL</title>
        <meta name="description" content="Обезличенные кейсы HEIMDALL: проверка контрагентов, поставщиков из Китая, кандидатов, скрытых бенефициаров, AML/KYC и due diligence перед сделкой." />
        <link rel="canonical" href="https://www.heimdall-group.ru/cases" />
      </Head>

      <main className="min-h-screen overflow-hidden bg-[#111713] text-white">
        <div className="fixed inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-[#111713]" />
          <div className="absolute inset-0 opacity-[0.045] [background-image:linear-gradient(rgba(255,255,255,0.14)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.14)_1px,transparent_1px)] [background-size:52px_52px]" />
        </div>

        <HeimdallNav language="ru" />

        <section className="chapter-frame">
          <Chapter>
            <div className="inline-flex items-center gap-3 rounded-full border border-[#D6A84F]/25 bg-[#D6A84F]/10 px-5 py-2 text-xs uppercase tracking-[0.24em] text-[#F7D784]">
              <FileSearch className="h-4 w-4" />
              Архив проверок
            </div>

            <h1 className="mt-8 text-4xl font-semibold leading-tight sm:text-5xl">
              Кейсы и сценарии проверок
            </h1>

            <p className="mt-8 max-w-3xl text-lg leading-8 text-white/64 md:text-xl md:leading-9">
              Обезличенные сценарии проверок: без раскрытия клиентов, персональных данных и конфиденциальных деталей.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {filters.map((item) => (
                <span key={item} className="rounded-full border border-white/10 bg-white/[0.055] px-4 py-2 text-sm text-white/68">{item}</span>
              ))}
            </div>
          </Chapter>

          <div className="case-index-intro border-l border-[#e8d49c]/40 pl-6">
            <div className="grid gap-0">
              {[
                [`${caseStudies.length} кейсов`, 'поставщики, контрагенты, кандидаты, AML и сделки'],
                ['без персональных данных', 'только логика риска и управленческий вывод'],
                ['прикладной формат', 'что проверяли, что нашли, какое решение принято']
              ].map(([title, text]) => (
                <div key={title} className="border-b border-white/15 py-4">
                  <div className="text-sm font-semibold text-[#F7D784]">{title}</div>
                  <div className="mt-1 text-sm leading-6 text-white/58">{text}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative z-10 mx-auto max-w-7xl px-4 pb-24 sm:px-5">
          <div className="border-t border-white/15">{caseStudies.map((item, index) => (
            <Link key={item.slug} href={`/cases/${item.slug}`} className="case-index-row group grid gap-4 border-b border-white/15 py-7 md:grid-cols-[56px_1fr_1fr_auto] md:gap-6">
              <span className="case-index-number">{String(index + 1).padStart(2, '0')}</span>
              <div><p className="text-sm text-[#F7D784]">{item.category}</p><h2 className="mt-2 text-xl font-semibold">{item.title}</h2></div>
              <p className="text-sm leading-7 text-white/70">{item.summary}</p>
              <ArrowRight aria-label="Читать кейс" className="h-5 w-5 text-[#F7D784] transition group-hover:translate-x-1" />
            </Link>
          ))}</div>
        </section>

        <section className="relative z-10 mx-auto max-w-7xl px-4 pb-32 sm:px-5">
          <div className="grid gap-8 rounded-[42px] border border-[#D6A84F]/20 bg-[#D6A84F]/[0.07] p-8 backdrop-blur-2xl md:p-12 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <Network className="mb-6 h-8 w-8 text-[#F7D784]" />
              <h2 className="max-w-4xl text-4xl font-semibold tracking-[-0.05em] md:text-6xl">
                Каждый кейс показывает управленческий риск, а не просто набор фактов
              </h2>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-white/64">
                HEIMDALL помогает увидеть проблему до сделки, найма, партнерства, оплаты поставщику или передачи доступа.
              </p>
            </div>
            <Link href="/services" className="inline-flex items-center justify-center gap-3 rounded-2xl bg-[#D6A84F] px-7 py-4 font-semibold text-[#050816]">
              Выбрать проверку <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        <HeimdallFooter language="ru" />
      </main>
    </>
  )
}
