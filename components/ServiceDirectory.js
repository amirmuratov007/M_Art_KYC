import Chapter from '@/components/Chapter'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

export default function ServiceDirectory({ services, language = 'ru', onContact }) {
  const ru = language === 'ru'
  return (
    <section className="service-directory relative z-10">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:py-24">
        <Chapter>
          <p>HEIMDALL / {ru ? 'Услуги' : 'Services'}</p><h1>{ru ? 'Проверка начинается с вопроса.' : 'Every review starts with a question.'}</h1><div><p>{ru ? 'Выберите направление или расскажите нам о задаче - поможем определить подходящий формат.' : 'Choose an area or tell us what you need - we will help define the right scope.'}</p><button type="button" onClick={() => onContact()}>{ru ? 'Обсудить задачу' : 'Discuss a review'}<ArrowUpRight aria-hidden="true" /></button></div>
        </Chapter>
        <div className="directory-list">
          {services.map((service, index) => {
            const Icon = service.icon
            return <article className="directory-row" key={service.href}><span className="directory-number">{String(index + 1).padStart(2, '0')}</span><div className="directory-title"><Icon aria-hidden="true" /><h2>{service.title}</h2>{service.meta && <small>{service.meta}</small>}</div><div className="directory-description"><p>{service.text}</p><small>{ru ? 'Подходит:' : 'Useful for:'} {service.bestFor}</small></div><div className="directory-actions"><Link href={service.href}>{ru ? 'Подробнее' : 'Details'}<ArrowUpRight aria-hidden="true" /></Link><button type="button" onClick={() => onContact(service.title)}>{ru ? 'Обсудить' : 'Discuss'}</button></div></article>
          })}
        </div>
      </div>
    </section>
  )
}
