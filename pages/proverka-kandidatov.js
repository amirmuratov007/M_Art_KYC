import Chapter from '@/components/Chapter'
import Head from 'next/head'
import Link from 'next/link'
import { useState } from 'react'
import { ArrowRight, FileSearch, UserRoundCheck, MessageCircle, ClipboardCheck } from 'lucide-react'
import HeimdallNav from '@/components/HeimdallNav'
import HeimdallFooter from '@/components/HeimdallFooter'
import ContactModal from '@/components/ContactModal'

const stepsRu = [
  { title: 'Задача', icon: ClipboardCheck, text: 'Согласуем должность, цели проверки и состав сведений, необходимых для работы.' },
  { title: 'Источники', icon: FileSearch, text: 'Изучаем допустимые источники и материалы, предоставленные для проверки.' },
  { title: 'Уточнение', icon: MessageCircle, text: 'Отмечаем расхождения и вопросы, которые важно дополнительно прояснить.' },
  { title: 'Заключение', icon: UserRoundCheck, text: 'Передаем факты, источники и вопросы для решения специалисту заказчика.' }
]
const stepsEn = [
  { title: 'Scope', icon: ClipboardCheck, text: 'We agree on the role, purpose and information needed for the review.' },
  { title: 'Sources', icon: FileSearch, text: 'We examine appropriate sources and materials provided for the review.' },
  { title: 'Clarification', icon: MessageCircle, text: 'We flag discrepancies and questions that need further clarification.' },
  { title: 'Findings', icon: UserRoundCheck, text: 'We provide the client with findings, sources and questions for consideration.' }
]

export function CandidatePage({ language = 'ru' }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const ru = language === 'ru'
  const steps = ru ? stepsRu : stepsEn
  const Icon = steps[active].icon

  return (
    <>
      <Head>
        <title>{ru ? 'Проверка кандидатов перед наймом' : 'Candidate screening before hiring'} | HEIMDALL</title>
        <meta name="description" content={ru ? 'Проверка кандидатов перед наймом: профессиональный контекст, возможные конфликты интересов и открытые источники.' : 'Candidate screening: professional background, potential conflicts of interest and public sources.'} />
        <link rel="canonical" href={`https://www.heimdall-group.ru${ru ? '/proverka-kandidatov' : '/background-check'}`} />
      </Head>
      <main className="min-h-screen overflow-hidden bg-[#111713] text-white">
        <HeimdallNav language={language} />
        <section className="editorial-service-hero relative z-10">
          <div className="editorial-service-scene" aria-hidden="true" />
          <div className="relative mx-auto max-w-7xl px-5 py-16 sm:py-20">
            <div className="max-w-2xl">
              <Chapter>
                <p className="text-sm text-[#F7D784]">HEIMDALL / {ru ? 'Кадровая безопасность' : 'Hiring risk'}</p>
                <h1 className="mt-6 text-4xl font-semibold leading-tight sm:text-5xl">{ru ? 'Проверка кандидатов перед наймом' : 'Candidate screening before hiring'}</h1>
                <p className="mt-6 text-base leading-8 text-white/80 sm:text-lg">{ru ? 'Помогаем работодателю уточнить профессиональные сведения и возможные конфликты интересов до назначения на должность.' : 'We help employers clarify professional information and potential conflicts of interest before an appointment.'}</p>
                <div className="mt-8 flex flex-wrap items-center gap-5"><button type="button" onClick={() => setOpen(true)} className="inline-flex items-center gap-3 bg-[#e8d49c] px-6 py-4 font-semibold text-[#151914] transition hover:bg-white">{ru ? 'Обсудить проверку' : 'Discuss a review'} <ArrowRight className="h-4 w-4" /></button><Link href={ru ? '/sample-reports' : '/sample-reports-en'} className="text-sm font-semibold text-white underline underline-offset-4">{ru ? 'Пример отчета' : 'Sample report'}</Link></div>
              </Chapter>
            </div>
          </div>
        </section>
        <section className="candidate-path mx-auto max-w-7xl px-5 py-16 sm:py-20" aria-labelledby="candidate-path-title">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]"><div><p className="text-sm text-[#e8d49c]">{ru ? 'Четыре этапа' : 'Four steps'}</p><h2 id="candidate-path-title" className="mt-4 text-3xl font-semibold sm:text-4xl">{ru ? 'Как проходит проверка' : 'How the review works'}</h2><p className="mt-5 max-w-lg text-base leading-8 text-white/70">{ru ? 'Объем работы согласуется заранее. Итоговое решение по кандидату принимает работодатель.' : 'The scope is agreed in advance. The employer makes the final hiring decision.'}</p></div>
            <div><div className="candidate-path-controls" aria-label={ru ? 'Этапы проверки кандидата' : 'Candidate review steps'}>{steps.map((step, index) => <button key={step.title} type="button" aria-pressed={active === index} onClick={() => setActive(index)} className={`candidate-path-button ${active === index ? 'is-active' : ''}`}><span>0{index + 1}</span>{step.title}</button>)}</div><div className="candidate-path-detail" aria-live="polite"><div key={active} className="candidate-path-icon"><Icon aria-hidden="true" /></div><div><h3 className="text-xl font-semibold">{steps[active].title}</h3><p className="mt-3 text-sm leading-7 text-white/75">{steps[active].text}</p></div></div></div>
          </div>
        </section>
        <section className="mx-auto grid max-w-7xl gap-8 border-t border-white/15 px-5 py-16 md:grid-cols-2"><div><h2 className="text-2xl font-semibold">{ru ? 'Для каких задач' : 'When it helps'}</h2><p className="mt-4 text-base leading-8 text-white/70">{ru ? 'Проверка может быть полезна при найме руководителей, специалистов с доступом к финансам, закупкам и конфиденциальной информации.' : 'Reviews can support hiring for management roles and positions with access to finance, procurement or confidential information.'}</p></div><div><h2 className="text-2xl font-semibold">{ru ? 'Данные и закон' : 'Data and legal basis'}</h2><p className="mt-4 text-base leading-8 text-white/70">{ru ? 'Состав проверки и основания обработки персональных данных определяются до начала работы. Доступ к закрытым сведениям не предполагается без законных оснований.' : 'The scope and legal basis for processing personal data are agreed before work begins. Restricted information is not accessed without a lawful basis.'}</p><Link href={ru ? '/personal-data-policy' : '/privacy-en'} className="mt-5 inline-block text-sm font-semibold text-[#e8d49c] underline underline-offset-4">{ru ? 'Политика обработки данных' : 'Privacy policy'}</Link></div></section>
        <HeimdallFooter language={language} />
      </main>
      <ContactModal open={open} onClose={() => setOpen(false)} language={language} defaultTopic={ru ? 'Проверка кандидата' : 'Candidate screening'} />
    </>
  )
}

export default function Page() { return <CandidatePage language="ru" /> }
