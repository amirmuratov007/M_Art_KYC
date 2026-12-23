import Chapter from '@/components/Chapter'
import Head from 'next/head'
import Link from 'next/link'
import { useMemo, useState } from 'react'
import HeimdallNav from '@/components/HeimdallNav'
import telegramPosts from '../data/telegramPostsEn'
import { Search, Send, ArrowRight } from 'lucide-react'

const categories = ['All', ...Array.from(new Set(telegramPosts.map((post) => post.category)))]

export default function JournalEnPage() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase()
    return telegramPosts.filter((post) => {
      const byCategory = category === 'All' || post.category === category
      const searchText = [post.title, post.text, post.category, ...(post.body || [])].join(' ').toLowerCase()
      const byQuery = !q || searchText.includes(q)
      return byCategory && byQuery
    })
  }, [query, category])

  return (
    <>
      <Head>
        <title>Telegram Journal | HEIMDALL</title>
        <meta name="description" content="HEIMDALL journal on counterparty intelligence, executive screening, beneficial ownership, sanctions exposure and due diligence." />
        <link rel="canonical" href="https://www.heimdall-group.ru/journal-en" />
      </Head>

      <main className="min-h-screen overflow-hidden bg-[#111713] text-white">
        <div className="fixed inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-[#111713]" />
        </div>

        <HeimdallNav language="en" />

        <section className="editorial-service-hero relative z-10">
          <div className="editorial-service-scene" aria-hidden="true" />
          <div className="relative mx-auto max-w-7xl px-5 py-16 sm:py-20"><div className="max-w-2xl">
            <Chapter>
              <div className="inline-flex items-center gap-3 text-sm text-[#F7D784]">
                <Send className="h-4 w-4" />
                HEIMDALL Intelligence Journal
              </div>
              <h1 className="mt-6 text-4xl font-semibold leading-tight sm:text-5xl">
                Intelligence notes and risk briefings
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-white/80 sm:text-lg">
                Analytical notes on counterparty intelligence, executive screening, beneficial ownership, sanctions exposure and corporate risk.
              </p>
            </Chapter>
          </div></div>
        </section>

        <section className="relative z-10 mx-auto max-w-7xl px-5 pb-10">
          <div className="grid gap-5 border-b border-white/15 pb-5 md:grid-cols-[1fr_auto] md:items-center">
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-white/35" />
              <input value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search publications" placeholder="Search publications" className="w-full rounded-2xl border border-white/10 bg-black/25 px-12 py-4 text-white outline-none placeholder:text-white/35 focus:border-sky-300/40" />
            </div>
            <div className="flex max-w-full gap-2 overflow-x-auto pb-1 md:pb-0">
              {categories.map((item) => (
                <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)} className={`shrink-0 rounded-md border px-4 py-2 text-sm transition ${category === item ? 'border-[#e8d49c] bg-[#e8d49c] text-[#151914]' : 'border-white/15 text-white/70 hover:text-white'}`}>
                  {item}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="relative z-10 mx-auto max-w-7xl px-5 pb-24">
          <div className="border-t border-white/15">
            {filteredPosts.map((post) => (
              <article key={post.slug} className="group grid gap-4 border-b border-white/15 py-7 md:grid-cols-[180px_1fr_auto] md:gap-8">
                <div className="flex flex-wrap items-start gap-x-4 gap-y-2 md:flex-col">
                  <span className="text-sm text-[#F7D784]">{post.category}</span>
                  <span className="text-sm text-white/40">{post.date}</span>
                </div>
                <div><h2 className="text-2xl font-semibold">{post.title}</h2><p className="mt-3 max-w-3xl text-sm leading-7 text-white/70">{post.text}</p></div>
                <Link href={`/journal-en/${post.slug}`} className="inline-flex items-center gap-2 self-start py-2 text-sm font-semibold text-[#F7D784]">
                  Read briefing
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </Link>
              </article>
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <div className="rounded-[34px] border border-white/10 bg-white/[0.045] p-10 text-center text-white/55">
              No publications found.
            </div>
          )}
        </section>

        <section className="relative z-10 mx-auto max-w-7xl px-5 pb-32">
          <div className="grid gap-8 rounded-[42px] border border-sky-300/20 bg-gradient-to-br from-sky-500/12 via-white/[0.04] to-transparent p-10 backdrop-blur-2xl md:p-16 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <div className="text-sm uppercase tracking-[0.25em] text-sky-300/80">Telegram HEIMDALL</div>
              <h2 className="mt-5 max-w-4xl text-4xl font-semibold tracking-[-0.05em] md:text-6xl">Follow the channel</h2>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-white/64">
                Short intelligence notes about counterparties, executives, beneficial ownership and corporate risk.
              </p>
            </div>
            <a href="https://t.me/heimdall_risk" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-3 rounded-2xl bg-sky-500 px-7 py-4 font-semibold text-white shadow-[0_0_45px_rgba(56,189,248,0.30)]">
              Open channel
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </section>
      </main>
    </>
  )
}
