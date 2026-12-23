import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/router'
import { ArrowUpRight, Pause, Play } from 'lucide-react'
import Link from 'next/link'
import Head from 'next/head'
import HeimdallNav from './HeimdallNav'
import HeimdallFooter from './HeimdallFooter'
import { detectSiteLanguage } from '@/lib/languageRoutes.mjs'
import { animateChapter, selectScene } from '@/lib/chapters.mjs'

export default function Chapter({ children }) {
  const { pathname, query } = useRouter()
  const path = query.slug ? pathname.replace('[slug]', query.slug) : pathname
  const language = detectSiteLanguage(path)
  const scene = selectScene(path)
  const canvas = useRef(null)
  const [paused, setPaused] = useState(false)
  const ru = language === 'ru'
  const label = paused ? (ru ? 'Продолжить анимацию' : 'Resume animation') : (ru ? 'Приостановить анимацию' : 'Pause animation')
  useEffect(() => animateChapter(canvas.current, selectScene(path), paused), [path, paused])
  return (
    <div className="chapter" data-scene={scene.subject}>
      <div className="chapter-view" aria-hidden="true">
        <div className="chapter-photo" style={{ backgroundImage: 'url(/watch-' + scene.sheet + '.webp)', backgroundPosition: scene.position }}>
          <canvas key={path} width="768" height="512" ref={canvas} />
        </div>
      </div>
      <div className="chapter-copy">{children}</div>
      <button className="chapter-motion" type="button" aria-label={label} title={label} onClick={() => setPaused(!paused)}>
        {paused ? <Play size={16} /> : <Pause size={16} />}
      </button>
    </div>
  )
}

export function ChapterPage({ title, children }) {
  const { pathname } = useRouter()
  const language = detectSiteLanguage(pathname)
  const ru = language === 'ru'
  return (
    <main>
      <Head><title>{title} | HEIMDALL</title></Head>
      <HeimdallNav language={language} />
      <Chapter>
        <div>HEIMDALL</div>
        <h1>{title}</h1>
        {children}
        <div>
          <Link href={ru ? '/contact' : '/en#lead'}>{ru ? 'Обсудить задачу' : 'Discuss a project'}<ArrowUpRight /></Link>
          <Link href={ru ? '/sample-reports' : '/sample-reports-en'}>{ru ? 'Примеры отчётов' : 'Sample reports'}</Link>
        </div>
      </Chapter>
      <HeimdallFooter language={language} />
    </main>
  )
}
