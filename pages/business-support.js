import Chapter from '@/components/Chapter'
import Head from 'next/head'
import Link from 'next/link'
import HeimdallNav from '@/components/HeimdallNav'
import HeimdallFooter from '@/components/HeimdallFooter'
import SupportRequestForm from '@/components/SupportRequestForm'
import { ArrowRight, LockKeyhole, CheckCircle2 } from 'lucide-react'

const packages = [
  ['Базовое сопровождение', 'от 200 000 ₽ / месяц', 'до 8 проверок в месяц', 'проверка контрагентов и кандидатов', 'ежемесячный риск-обзор'],
  ['Расширенное сопровождение', 'от 350 000 ₽ / месяц', 'до 18 проверок в месяц', 'углублённые отчёты', 'доступ к клиентскому приложению'],
  ['Стратегическое сопровождение', 'от 600 000 ₽ / месяц', 'индивидуальный объём проверок', 'корпоративная разведка', 'закрытый формат и NDA']
]

export default function BusinessSupportPage() {
  return (
    <>
      <Head>
        <title>Комплексное сопровождение бизнеса | HEIMDALL</title>
        <meta name="description" content="Комплексное сопровождение бизнеса HEIMDALL: постоянная проверка контрагентов, кандидатов, бенефициаров, поставщиков и корпоративных рисков." />
        <link rel="canonical" href="https://www.heimdall-group.ru/business-support" />
      </Head>

      <main className="editorial-inner min-h-screen overflow-hidden bg-[#111713] text-white">
        <div className="fixed inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-[#111713]" />
        </div>

        <HeimdallNav language="ru" />

        <section className="chapter-frame">
          <Chapter>
            <div className="inline-flex items-center gap-3 rounded-full border border-[#D6A84F]/25 bg-[#D6A84F]/10 px-5 py-2 text-sm uppercase tracking-[0.24em] text-[#F7D784]">
              <LockKeyhole className="h-4 w-4" />
              Комплексное сопровождение
            </div>
            <h1 className="mt-9 text-5xl font-semibold leading-[0.95] tracking-[-0.06em] md:text-8xl">Постоянная защита бизнеса от скрытых рисков</h1>
            <p className="mt-9 max-w-3xl text-xl leading-9 text-white/64">HEIMDALL сопровождает бизнес на постоянной основе: проверяет контрагентов, кандидатов, поставщиков, бенефициаров, сделки и репутационные риски до того, как они станут проблемой.</p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a href="#support-request" className="inline-flex items-center justify-center gap-3 rounded-2xl bg-sky-500 px-7 py-4 font-semibold text-white shadow-[0_0_45px_rgba(56,189,248,0.28)]">Оставить заявку <ArrowRight className="h-4 w-4" /></a>
              <Link href="/sample-reports" className="inline-flex items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/10 px-7 py-4 font-semibold text-white">Смотреть отчёты</Link>
            </div>
          </Chapter>
          <div className="support-cycle" aria-label="Состав сопровождения">
              <div className="text-sm text-[#F7D784]">Цикл сопровождения</div>
              <div className="mt-5 grid">
                {[
                  ['Проверки', 'контрагенты, кандидаты, бенефициары'],
                  ['Мониторинг', 'суды, санкции, репутация'],
                  ['Отчёты', 'выводы и рекомендации'],
                  ['Приложение', 'доступ для клиентов сопровождения']
                ].map(([label, value], index) => (
                  <details key={label} className="support-cycle-item" open={index === 0 ? true : undefined}><summary><span>0{index + 1}</span><strong>{label}</strong><i aria-hidden="true">+</i></summary><p>{value}</p></details>
                ))}
              </div>
          </div>
        </section>

        <section className="relative z-10 mx-auto max-w-7xl px-5 pb-24">
          <div className="mb-10 max-w-4xl"><div className="text-sm uppercase tracking-[0.25em] text-sky-300/80">Прайс-лист</div><h2 className="mt-4 text-4xl font-semibold tracking-[-0.05em] md:text-6xl">Стоимость сопровождения</h2></div>
          <div className="grid gap-6 lg:grid-cols-3">
            {packages.map(([name, price, a, b, c], index) => (
              <div key={name} className={`rounded-[42px] border p-8 backdrop-blur-2xl ${index === 1 ? 'border-sky-300/30 bg-sky-300/10' : 'border-white/10 bg-white/[0.045]'}`}>
                <h3 className="text-3xl font-semibold tracking-[-0.04em]">{name}</h3>
                <div className="mt-8 text-4xl font-semibold tracking-[-0.04em] text-sky-100">{price}</div>
                <div className="mt-8 space-y-3">{[a,b,c].map((feature) => <div key={feature} className="flex gap-3 rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white/70"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" />{feature}</div>)}</div>
              </div>
            ))}
          </div>
        </section>

        <section id="support-request" className="relative z-10 mx-auto max-w-4xl scroll-mt-28 px-5 pb-32"><SupportRequestForm language="ru" /></section>
        <HeimdallFooter language="ru" />
      </main>
    </>
  )
}
