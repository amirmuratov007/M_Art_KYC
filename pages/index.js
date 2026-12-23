import Head from 'next/head'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import HeimdallFooter from '@/components/HeimdallFooter'
import HeimdallNav from '@/components/HeimdallNav'
import { IntelligenceHero, IntelligenceExplorer } from '@/components/IntelligenceExperience'

const productPath = [
  { step: '01', title: 'Экспресс', meta: '19 000 ₽ · 1 рабочий день', text: 'Первичная проверка перед авансом, договором или отсрочкой. Помогает вовремя остановиться или понять, куда смотреть дальше.', href: '/proverka-kontragenta' },
  { step: '02', title: 'Расширенная проверка', meta: 'от 45 000 ₽ · 2-5 рабочих дней', text: 'Для сделки, где важны владельцы, связанные компании, судебная история, финансовые и репутационные сигналы.', href: '/proverka-kontragenta-pered-sdelkoy' },
  { step: '03', title: 'Глубокая проверка', meta: 'состав и цена согласуются заранее', text: 'Для инвестиций, покупки доли, сложной структуры, зарубежного элемента или большого массива документов.', href: '/due-diligence-russia' },
  { step: '04', title: 'Мониторинг', meta: 'на срок договора', text: 'Следим за сменой владельцев, новыми исками и признаками банкротства. Сообщаем, если пора пересмотреть условия сделки.', href: '/business-support' }
]

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'HEIMDALL',
  url: 'https://www.heimdall-group.ru/',
  email: 'a.muradov@heimdall-group.ru',
  telephone: '+79936984959',
  sameAs: ['https://t.me/heimdall_risk']
}

export default function HomePage() {
  return (
    <>
      <Head>
        <title>HEIMDALL | Проверка контрагентов перед сделкой</title>
        <meta name="description" content="HEIMDALL помогает проверить контрагента перед авансом, договором или отсрочкой: факты, риски, платежный маршрут и понятный следующий шаг." />
        <link rel="canonical" href="https://www.heimdall-group.ru/" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
      </Head>

      <main className="min-h-screen bg-[#f2f4ee]">
        <HeimdallNav language="ru" />
        <IntelligenceHero language="ru" />
        <IntelligenceExplorer language="ru" />
        <section className="intelligence-services" id="product-path">
          <div className="mx-auto max-w-7xl px-5 py-16 sm:py-24">
            <div className="intelligence-section-heading"><div><p>Форматы работы</p><h2>Проверка под задачу</h2></div><Link href="/services">Все услуги <ArrowUpRight aria-hidden="true" /></Link></div>
            <div className="intelligence-service-list">
              {productPath.map((item) => <Link key={item.step} href={item.href} className="intelligence-service-row"><span>{item.step}</span><div><h3>{item.title}</h3><small>{item.meta}</small></div><p>{item.text}</p><ArrowUpRight aria-hidden="true" /></Link>)}
            </div>
          </div>
        </section>
        <section className="intelligence-trust">
          <div className="mx-auto max-w-7xl px-5 py-16 sm:py-24">
            <div className="intelligence-section-heading"><div><p>Как устроена работа</p><h2>Факты, которые можно проверить</h2></div></div>
            <div className="intelligence-trust-grid">
              <Link href="/sample-reports"><span>01</span><h3>Пример отчета</h3><p>Посмотрите структуру справки и формат вывода.</p><ArrowUpRight aria-hidden="true" /></Link>
              <Link href="/methodology"><span>02</span><h3>Методология</h3><p>Узнайте, как сопоставляются сведения и источники.</p><ArrowUpRight aria-hidden="true" /></Link>
              <Link href="/trust-center"><span>03</span><h3>Центр доверия</h3><p>Условия работы, конфиденциальность и данные.</p><ArrowUpRight aria-hidden="true" /></Link>
            </div>
          </div>
        </section>
        <HeimdallFooter language="ru" />
      </main>
    </>
  )
}
