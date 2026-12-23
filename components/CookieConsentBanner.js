import Link from 'next/link'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import { detectSiteLanguage } from '@/lib/languageRoutes.mjs'

const STORAGE_KEY = 'heimdall_cookie_consent'
const CONSENT_EVENT = 'heimdall-cookie-consent-change'

export function getHeimdallCookieConsent() {
  if (typeof window === 'undefined') return null
  try {
    return window.localStorage.getItem(STORAGE_KEY)
  } catch (error) {
    return null
  }
}

export default function CookieConsentBanner() {
  const [visible, setVisible] = useState(false)
  const router = useRouter()
  const ru = detectSiteLanguage(router.pathname, router.asPath) === 'ru'

  useEffect(() => {
    const saved = getHeimdallCookieConsent()
    if (!saved) setVisible(true)
  }, [])

  const saveConsent = (value) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, value)
      window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: value }))
    } catch (error) {}
    setVisible(false)
  }

  if (!visible) return null

  return (
    <aside className="watch-consent" aria-label={ru ? 'Cookie и аналитика' : 'Cookies and analytics'}>
      <div>
        <p>
          {ru ? 'Используем необходимые cookie. Аналитика - с вашего согласия.' : 'We use essential cookies. Analytics are optional.'}
          {' '}<Link href={ru ? '/privacy' : '/privacy-en'}>{ru ? 'Конфиденциальность' : 'Privacy'}</Link>
          {' · '}<Link href="/personal-data-policy">{ru ? 'Персональные данные' : 'Personal data (RU)'}</Link>
        </p>
        <div>
          <button type="button" onClick={() => saveConsent('declined')}>{ru ? 'Отклонить' : 'Decline'}</button>
          <button type="button" onClick={() => saveConsent('accepted')}>{ru ? 'Принять' : 'Accept'}</button>
        </div>
      </div>
    </aside>
  )
}
