import Chapter from '@/components/Chapter'
import HeimdallNav from '@/components/HeimdallNav'
import HeimdallFooter from '@/components/HeimdallFooter'
import Head from 'next/head'

const faq = [
  ['Как проходит проверка?', 'Проверка включает анализ судебной истории, санкционных рисков, репутации и связанных лиц.'],
  ['Что получает клиент?', 'Клиент получает структурированный аналитический отчёт с выводами и рекомендацией.']
]

const benefits = ['Business intelligence','Due diligence','Risk analytics','Counterparty intelligence']

export default function Page() {
  return (
    <>
      <Head>
        <title>Корпоративная разведка | HEIMDALL</title>
        <meta name="description" content="HEIMDALL проводит корпоративную разведку, due diligence и risk intelligence." />
      </Head>

      <main className="min-h-screen text-white">
        <HeimdallNav language="ru" />
        <div className="legacy-chapter">
          <Chapter>
            <div className="inline-flex rounded-full border border-sky-300/20 bg-sky-300/10 px-5 py-2 text-sm uppercase tracking-[0.24em] text-sky-200">
              HEIMDALL Intelligence
            </div>

            <h1 className="mt-10 text-5xl font-semibold leading-[0.95] tracking-[-0.06em] md:text-7xl">
              Корпоративная разведка и бизнес-аналитика
            </h1>

            <p className="mt-10 text-xl leading-9 text-white/65">
              Проверка партнёров, сделок и скрытых рисков.
            </p>
          </Chapter>

          <section className="mt-16 grid gap-5 md:grid-cols-2">
            {benefits.map((item) => (
              <div
                key={item}
                className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6"
              >
                <div className="text-lg font-semibold text-sky-100">
                  {item}
                </div>
              </div>
            ))}
          </section>

          <section className="mt-20">
            <h2 className="text-3xl font-semibold">FAQ</h2>

            <div className="mt-8 space-y-5">
              {faq.map(([q, a]) => (
                <div
                  key={q}
                  className="rounded-[24px] border border-white/10 bg-white/[0.04] p-6"
                >
                  <div className="text-xl font-semibold">{q}</div>

                  <div className="mt-3 leading-7 text-white/65">
                    {a}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
        <HeimdallFooter language="ru" />
      </main>
    </>
  )
}
