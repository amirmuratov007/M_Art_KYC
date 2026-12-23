import { useState } from 'react'
import { Building2, FileSearch, Landmark, PackageCheck, MailSearch, PhoneCall, ShieldCheck, FileCheck2 } from 'lucide-react'

const stories = {
  supplier: {
    ru: { label: 'Маршрут поставки', title: 'От предложения до оплаты', note: 'Пример последовательности проверки. Состав согласуется под сделку.', steps: [['Компания', 'Сверяем регистрационные сведения и профиль компании.', Building2], ['Документы', 'Сопоставляем договор, контакты и предоставленные документы.', FileSearch], ['Получатель', 'Уточняем, кому предлагается перевести деньги и на каком основании.', Landmark], ['Поставка', 'Обсуждаем документы и контрольные точки до отгрузки.', PackageCheck]] },
    en: { label: 'Supplier review', title: 'From offer to payment', note: 'An example review sequence. The scope is agreed for each transaction.', steps: [['Company', 'We compare registration details and the company profile.', Building2], ['Documents', 'We review the agreement, contacts and documents provided.', FileSearch], ['Recipient', 'We clarify who is to receive payment and on what basis.', Landmark], ['Shipment', 'We discuss documentation and checkpoints before dispatch.', PackageCheck]] }
  },
  security: {
    ru: { label: 'Работа с сигналом', title: 'Как разбираем инцидент', note: 'Иллюстрация процесса. Состав и сроки зависят от договора.', steps: [['Сигнал', 'Получаем описание события и фиксируем контекст.', MailSearch], ['Сверка', 'Уточняем факты и, если нужно, связываемся с участниками.', PhoneCall], ['Действие', 'Передаем заказчику возможные варианты реагирования.', ShieldCheck], ['Вывод', 'Фиксируем результаты и вопросы, требующие дальнейшей работы.', FileCheck2]] },
    en: { label: 'Incident response', title: 'How we review a signal', note: 'An illustrative process. Scope and timing depend on the agreement.', steps: [['Signal', 'We receive the event description and establish the context.', MailSearch], ['Check', 'We clarify the facts and contact relevant parties where needed.', PhoneCall], ['Action', 'We provide the client with possible response options.', ShieldCheck], ['Findings', 'We record findings and issues that need further work.', FileCheck2]] }
  }
}

export default function DecisionTrail({ variant, language = 'ru' }) {
  const [active, setActive] = useState(0)
  const story = stories[variant]?.[language] || stories[variant]?.ru
  if (!story) return null
  const [title, detail, Icon] = story.steps[active]
  return (
    <section className={`decision-trail decision-trail-${variant} relative z-10`} aria-label={story.label}>
      <div className="mx-auto max-w-7xl px-5 py-16 sm:py-20">
        <div className="decision-trail-heading"><div><p>{story.label}</p><h2>{story.title}</h2></div><p>{story.note}</p></div>
        <div className="decision-trail-track">
          {story.steps.map(([name, , StepIcon], index) => <button key={name} type="button" aria-pressed={active === index} onClick={() => setActive(index)} className={`decision-trail-stop ${active === index ? 'is-active' : ''}`}><span className="decision-trail-number">0{index + 1}</span><StepIcon aria-hidden="true" /><strong>{name}</strong></button>)}
        </div>
        <div className="decision-trail-detail" aria-live="polite"><div key={active} className="decision-trail-mark"><Icon aria-hidden="true" /></div><div><h3>{title}</h3><p>{detail}</p></div></div>
      </div>
    </section>
  )
}
