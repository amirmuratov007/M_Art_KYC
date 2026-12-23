import Link from 'next/link'
import { useState } from 'react'
import ContactModal from '@/components/ContactModal'
import { ArrowLeft, ArrowRight, ArrowUpRight, Minus, Plus } from 'lucide-react'

const chapters = [
  {
    image: 'guardian',
    ru: {
      title: ['Деловая', 'разведка'], label: 'Контрагенты',
      copy: 'Выясним, кто стоит за компанией, как она исполняет договоры и чем вы рискуете перед сделкой.',
      href: '/proverka-kontragenta', topic: 'Проверка контрагента'
    },
    en: {
      title: ['Business', 'intelligence'], label: 'Counterparties',
      copy: 'Find out who owns the company, how it handles its obligations and where the deal could go wrong.',
      href: '/counterparty-check-before-deal', topic: 'Counterparty intelligence'
    }
  },
  {
    image: 'raven',
    ru: {
      title: ['Проверка', 'кандидатов'], label: 'Персонал',
      copy: 'Сверим опыт кандидата и проверим возможные конфликты интересов до назначения на ключевую должность.',
      href: '/proverka-kandidatov', topic: 'Проверка кандидата'
    },
    en: {
      title: ['Candidate', 'screening'], label: 'People',
      copy: 'Check a candidate’s work history and investigate potential conflicts of interest before a key appointment.',
      href: '/background-check', topic: 'Candidate screening'
    }
  },
  {
    image: 'beacon',
    ru: {
      title: ['Контроль', 'рисков'], label: 'Сопровождение',
      copy: 'Проследим за изменениями у ваших партнёров и предупредим о событиях, которые могут повлиять на поставку или оплату.',
      href: '/business-support', topic: 'Комплексное сопровождение'
    },
    en: {
      title: ['Risk', 'monitoring'], label: 'Monitoring',
      copy: 'Track changes at partner companies and get an early warning when a delivery or payment may be at risk.',
      href: '/business-support-en', topic: 'Business support'
    }
  }
]

export function IntelligenceHero({ language = 'ru' }) {
  const ru = language === 'ru'
  const [index, setIndex] = useState(0)
  const [contactOpen, setContactOpen] = useState(false)
  const current = chapters[index][language]
  const order = <>{ru ? 'Обсудить задачу' : 'Discuss a project'} <ArrowUpRight aria-hidden="true" /></>
  return (
    <>
    <section className="watch" lang={language} aria-label={ru ? 'Направления работы' : 'Our services'}>
      <div className="watch-art" aria-hidden="true">
        {chapters.map(({ image }, i) => (
          <img key={image} className={index === i ? 'current' : ''} alt=""
            src={`/heimdall-${image}.webp`} fetchPriority={i === 0 ? 'high' : 'low'} />
        ))}
      </div>
      <div className="watch-inner">
        <div className="watch-lead">
          <div className="watch-sign">{ru ? 'Агентство корпоративной безопасности' : 'Corporate security agency'}</div>
          <div aria-live="polite" aria-atomic="true">
            <div className="watch-story" key={index}>
              <h1>{current.title[0]}<br />{current.title[1]}<i aria-hidden="true" /></h1>
              <p>{current.copy}</p>
            </div>
          </div>
          <div className="watch-cta" id="lead">
            <button type="button" onClick={() => setContactOpen(true)}>{order}</button>
            <Link href={current.href}>{ru ? 'Подробнее' : 'Explore service'}<ArrowRight aria-hidden="true" /></Link>
          </div>
        </div>
        <div className="watch-switch">
          <div className="watch-tabs">
            {chapters.map((chapter, i) => (
              <button type="button" key={chapter.image} onClick={() => setIndex(i)} aria-pressed={i === index}>
                <span>0{i + 1}</span>{chapter[language].label}
              </button>
            ))}
          </div>
          <div className="watch-arrows">
            <button type="button" onClick={() => setIndex((index + chapters.length - 1) % chapters.length)}
              aria-label={ru ? 'Предыдущее направление' : 'Previous service'}><ArrowLeft /></button>
            <button type="button" onClick={() => setIndex((index + 1) % chapters.length)}
              aria-label={ru ? 'Следующее направление' : 'Next service'}><ArrowRight /></button>
          </div>
        </div>
      </div>
    </section>
    <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} language={language} defaultTopic={current.topic} />
    </>
  )
}

const situations = {
  ru: [
    ['Поставщик просит 70% аванса', 'Сопоставим объём заказа с оборотом поставщика и проверим споры о срывах поставок. В заключении укажем, какие подтверждения запросить до оплаты.', 'Проверка перед авансом', '/proverka-kompanii-pered-avansom'],
    ['Кандидат в закупки работал у подрядчика', 'Разберём, какую роль кандидат играл у подрядчика и сохранились ли деловые связи. Составим вопросы для собеседования, чтобы прояснить возможный конфликт интересов.', 'Проверка кандидата', '/proverka-kandidatov'],
    ['В новом счёте другой получатель', 'Сначала стоит связаться с поставщиком по знакомому номеру. Мы сверим стороны договора и счёта, проверим связь компаний и основание для платежа третьему лицу.', 'Проверка сделки', '/proverka-kontragenta-pered-sdelkoy']
  ],
  en: [
    ['A supplier wants 70% upfront', 'We compare the order value with the supplier’s turnover and examine disputes over late deliveries. Our report lists the documents to request before payment.', 'Prepayment checks', '/company-check-before-advance-payment'],
    ['A procurement candidate worked for a vendor', 'We examine their role at the vendor and look for continuing business ties. You receive interview questions that clarify potential conflicts of interest.', 'Candidate screening', '/background-check'],
    ['The new invoice names a different payee', 'Call your supplier on a known number first. We compare the contract and invoice, trace links between the companies and check the basis for paying a third party.', 'Transaction review', '/counterparty-check-before-deal']
  ]
}

export function IntelligenceExplorer({ language = 'ru' }) {
  const [open, setOpen] = useState(0)
  const ru = language === 'ru'
  return (
    <section className="watch-examples" aria-labelledby="questions-title">
      <div>
        <div>
          <div className="watch-sign">{ru ? 'Из практики' : 'Examples'}</div>
          <h2 id="questions-title">{ru ? 'Что проверим?' : 'What do we check?'}</h2>
          <Link href={ru ? '/cases' : '/cases-en'}>{ru ? 'Смотреть кейсы' : 'Read case studies'} <ArrowUpRight /></Link>
        </div>
        <div>
          {situations[language].map(([title, detail, action, href], i) => (
            <article key={href}>
              <h3>
                <button type="button" aria-expanded={open === i} aria-controls={`situation-${i}`}
                  onClick={() => setOpen(open === i ? null : i)}>
                  {title}{open === i ? <Minus /> : <Plus />}
                </button>
              </h3>
              <div id={`situation-${i}`} hidden={open !== i}>
                <p>{detail}</p>
                <Link href={href}>{action}<ArrowUpRight /></Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
