import Head from 'next/head'
import Link from 'next/link'
import HeimdallLogo from '@/components/HeimdallLogo'

export default function HeimdallPageShell({ title, description, switchHref, switchLabel, children }) {
  return (
    <>
      <Head>
        <title>{`${title} - HEIMDALL`}</title>
        <meta name="description" content={description} />
      </Head>

      <main className="min-h-screen overflow-hidden bg-[#111713] text-white">
        <div className="fixed inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-[#111713]" />
        </div>

        <header className="relative z-10 border-b border-white/10 bg-[#050816]/70 backdrop-blur-2xl">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
            <HeimdallLogo />
            <div className="flex items-center gap-3">
              <Link href={switchHref} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm">{switchLabel}</Link>
              <Link href="/contact" className="rounded-md bg-[#e8d49c] px-5 py-2.5 text-sm font-semibold text-[#151914]">{switchLabel === 'EN' ? 'Связаться' : 'Contact'}</Link>
            </div>
          </div>
        </header>

        {children}
      </main>
    </>
  )
}
