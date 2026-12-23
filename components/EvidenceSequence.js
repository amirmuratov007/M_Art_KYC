import { useState } from 'react'
import { Database, GitCompareArrows, SearchCheck, FileCheck2 } from 'lucide-react'

const stepsRu = [
  { title: 'Источники', icon: Database, text: 'Реестры, судебные материалы и документы заказчика помогают собрать исходные факты.' },
  { title: 'Сопоставление', icon: GitCompareArrows, text: 'Проверяем, относятся ли найденные записи и реквизиты к нужному участнику сделки.' },
  { title: 'Анализ', icon: SearchCheck, text: 'Уточняем противоречия и разбираем сигналы с учетом суммы, сроков и условий сделки.' },
  { title: 'Решение', icon: FileCheck2, text: 'В справке показываем источники, выявленные вопросы и возможные следующие действия.' }
]
const stepsEn = [
  { title: 'Sources', icon: Database, text: 'Registries, court materials and client documents help establish the initial facts.' },
  { title: 'Matching', icon: GitCompareArrows, text: 'We check whether records and payment details relate to the relevant party.' },
  { title: 'Analysis', icon: SearchCheck, text: 'We clarify discrepancies and assess signals in the context of the transaction.' },
  { title: 'Decision', icon: FileCheck2, text: 'The report sets out sources, outstanding questions and possible next steps.' }
]

export default function EvidenceSequence({ language = 'ru' }) {
  const [active, setActive] = useState(0)
  const ru = language === 'ru'
  const steps = ru ? stepsRu : stepsEn
  const StepIcon = steps[active].icon

  return (
    <section className="evidence-sequence relative z-10" aria-labelledby="evidence-sequence-title">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:py-20">
        <div className="evidence-heading"><p>{ru ? 'Путь проверки' : 'The review process'}</p><h2 id="evidence-sequence-title">{ru ? 'От данных к решению' : 'From information to decision'}</h2></div>
        <div className="evidence-layout">
          <div className="evidence-steps" aria-label={ru ? 'Этапы проверки' : 'Review steps'}>
            {steps.map((step, index) => {
              const Icon = step.icon
              return <button key={step.title} type="button" className={`evidence-step ${active === index ? 'is-active' : ''}`} onClick={() => setActive(index)} aria-pressed={active === index}><span>0{index + 1}</span><Icon aria-hidden="true" /><strong>{step.title}</strong></button>
            })}
          </div>
          <div className="evidence-detail" aria-live="polite">
            <div key={active} className="evidence-detail-mark" aria-hidden="true"><StepIcon /></div>
            <div><p className="evidence-detail-index">{ru ? 'Этап' : 'Step'} 0{active + 1} / 04</p><h3>{steps[active].title}</h3><p className="evidence-detail-text">{steps[active].text}</p></div>
          </div>
        </div>
      </div>
    </section>
  )
}
