import Head from 'next/head'
import Link from 'next/link'
import HeimdallNav from '@/components/HeimdallNav'
import HeimdallFooter from '@/components/HeimdallFooter'
import HeimdallConversionPanel from '@/components/HeimdallConversionPanel'
import HeimdallRiskTest from '@/components/HeimdallRiskTest'
import { IntelligenceHero, IntelligenceExplorer } from '@/components/IntelligenceExperience'
import { ArrowUpRight } from 'lucide-react'

const core = [
  ['Corporate intelligence', 'Ownership, litigation, financial history and business relationships.', '/counterparty-check-before-deal'],
  ['Executive screening', 'Conflicts of interest and reputational risks in senior appointments.', '/executive-background-check-en'],
  ['Due diligence', 'A closer look at an acquisition, investment or cross-border transaction.', '/due-diligence?lang=en'],
  ['Ongoing monitoring', 'Track changes in partner companies throughout a contract.', '/business-support-en']
]

export default function HomePageEn() {
  return (
    <>
      <Head>
        <title>HEIMDALL | Corporate intelligence and risk review</title>
        <meta name="description" content="HEIMDALL helps companies assess counterparties, candidates, beneficial owners and business risks before deals, hiring and partnerships are made." />
        <link rel="canonical" href="https://www.heimdall-group.ru/en" />
      </Head>

      <main className="min-h-screen bg-[#f2f4ee]">
        <HeimdallNav language="en" />
        <IntelligenceHero language="en" />
        <IntelligenceExplorer language="en" />
        <section className="intelligence-services">
          <div className="mx-auto max-w-7xl px-5 py-16 sm:py-24">
            <div className="intelligence-section-heading"><div><p>Our work</p><h2>Reviews for important decisions</h2></div><Link href="/services-en">All services <ArrowUpRight aria-hidden="true" /></Link></div>
            <div className="intelligence-service-list">{core.map(([title, text, href], index) => <Link key={href} href={href} className="intelligence-service-row"><span>0{index + 1}</span><div><h3>{title}</h3></div><p>{text}</p><ArrowUpRight aria-hidden="true" /></Link>)}</div>
          </div>
        </section>
        <section className="intelligence-trust">
          <div className="mx-auto max-w-7xl px-5 py-16 sm:py-24">
            <div className="intelligence-section-heading"><div><p>How we work</p><h2>Findings you can examine</h2></div></div>
            <div className="intelligence-trust-grid">
              <Link href="/sample-reports-en"><span>01</span><h3>Sample reports</h3><p>Explore the format and structure of our reports.</p><ArrowUpRight aria-hidden="true" /></Link>
              <Link href="/methodology-en"><span>02</span><h3>Methodology</h3><p>Learn how information and sources are compared.</p><ArrowUpRight aria-hidden="true" /></Link>
              <Link href="/trust-center-en"><span>03</span><h3>Trust center</h3><p>Our approach to confidentiality and data.</p><ArrowUpRight aria-hidden="true" /></Link>
            </div>
          </div>
        </section>
        <div className="bg-[#050816] text-white"><HeimdallRiskTest language="en" compact /><HeimdallConversionPanel language="en" /></div>
        <HeimdallFooter language="en" />
      </main>

    </>
  )
}
