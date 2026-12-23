import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { X, ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react'
import { useHeimdallAuth } from '@/components/HeimdallAuthProvider'
import { trackConversion } from '@/lib/conversionAnalytics'

const topics = [
  ['Проверка контрагента', 'Counterparty intelligence'],
  ['Проверка кандидата', 'Candidate screening'],
  ['Проверка домашнего персонала', 'Household staff check'],
  ['Проверка собственника квартиры', 'Apartment owner verification'],
  ['Проверка собственника автомобиля', 'Car owner verification'],
  ['Проверка бенефициаров', 'Beneficial ownership review'],
  ['AML / KYC', 'AML / KYC'],
  ['Due Diligence', 'Due Diligence'],
  ['Внутреннее расследование', 'Internal investigation'],
  ['Информационная безопасность', 'Information security'],
  ['Служба безопасности на аутсорсе', 'Outsourced security department'],
  ['Единый прайс и подбор услуги', 'Pricing and service selection'],
  ['Комплексное сопровождение', 'Business support'],
  ['Клиентское приложение', 'Client application'],
  ['Общий запрос', 'General request']
]

export default function ContactModal({ open, onClose, language = 'ru', defaultTopic }) {
  const ru = language === 'ru'
  const fallbackTopic = ru ? 'Общий запрос' : 'General request'
  const options = topics.map(pair => pair[ru ? 0 : 1])
  if (defaultTopic && !options.includes(defaultTopic)) options.unshift(defaultTopic)
  const { user, refreshSession } = useHeimdallAuth()
  const displayName = user?.user_metadata?.full_name || user?.email || ''
  const userCompany = user?.user_metadata?.company || ''
  const isAuthenticated = Boolean(user)
  const [status, setStatus] = useState('idle')
  const [errorMessage, setErrorMessage] = useState('')
  const closeRef = useRef(null)
  const dialogRef = useRef(null)
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose
  const [form, setForm] = useState({
    name: '',
    company: '',
    contact: '',
    topic: defaultTopic || fallbackTopic,
    message: ''
  })

  useEffect(() => {
    if (!open) {
      if (defaultTopic) setForm(current => current.topic === defaultTopic ? current : { ...current, topic: defaultTopic })
      return
    }
    setStatus('idle')
    setErrorMessage('')
    setForm((current) => ({
      ...current,
      name: isAuthenticated ? (displayName || current.name) : current.name,
      company: isAuthenticated ? (current.company || userCompany) : current.company,
      contact: isAuthenticated ? (user?.email || current.contact) : current.contact,
      topic: defaultTopic || current.topic || fallbackTopic
    }))
  }, [open, defaultTopic, fallbackTopic, isAuthenticated, displayName, userCompany, user?.email])

  useEffect(() => {
    if (open) trackConversion('lead_form_open')
  }, [open])

  useEffect(() => {
    if (!open) return
    const previousFocus = document.activeElement
    closeRef.current?.focus()
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onCloseRef.current()
      if (event.key !== 'Tab') return
      const controls = Array.from(dialogRef.current?.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])') || [])
      if (!controls.length) return
      if (event.shiftKey && document.activeElement === controls[0]) { event.preventDefault(); controls[controls.length - 1].focus() }
      else if (!event.shiftKey && document.activeElement === controls[controls.length - 1]) { event.preventDefault(); controls[0].focus() }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      previousFocus?.focus?.()
    }
  }, [open])

  if (!open) return null

  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }))

  const submit = async (event) => {
    event.preventDefault()
    if (status === 'loading') return
    setStatus('loading')
    setErrorMessage('')
    trackConversion('lead_form_submit')

    try {
      let response

      if (isAuthenticated) {
        const currentSession = await refreshSession()
        const accessToken = currentSession?.access_token

        if (!accessToken) {
          throw new Error(ru ? 'Сессия истекла. Войдите в кабинет заново.' : 'Session expired. Please sign in again.')
        }

        response = await fetch('/api/client-request', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${accessToken}`
          },
          body: JSON.stringify({
            service: form.topic || fallbackTopic,
            urgency: ru ? 'Обычная' : 'Normal',
            subject: form.topic || fallbackTopic,
            details: form.message || (ru
              ? 'Клиент оставил заявку с сайта как авторизованный пользователь.'
              : 'The client submitted a website request as an authenticated user.'),
            company: form.company || userCompany,
            contact: form.contact || user?.email || '',
            fullName: form.name || displayName || user?.email || ''
          })
        })
      } else {
        response = await fetch('/api/contact-request', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...form, language, source: 'contact_modal' })
        })
      }

      const data = await response.json().catch(() => ({}))

      if (!response.ok || data.ok === false) {
        throw new Error(data.error || 'Request failed')
      }

      trackConversion('lead_submit_success')
      setStatus('success')
      setForm({
        name: isAuthenticated ? (displayName || user?.email || '') : '',
        company: isAuthenticated ? userCompany : '',
        contact: isAuthenticated ? (user?.email || '') : '',
        topic: defaultTopic || fallbackTopic,
        message: ''
      })
    } catch (error) {
      trackConversion('lead_submit_error')
      setErrorMessage(error.message === 'Failed to fetch' ? (ru ? 'Проверьте подключение к интернету и попробуйте снова.' : 'Check your internet connection and try again.') : (error.message || (ru ? 'Попробуйте ещё раз.' : 'Please try again.')))
      setStatus('error')
    }
  }

  return (
    <div className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/75 px-4 py-6 backdrop-blur-xl">
      <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="contact-modal-title" className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-white/10 bg-[#07101f] p-6 shadow-2xl md:p-8">
        <button ref={closeRef} type="button" aria-label={ru ? 'Закрыть форму' : 'Close form'} onClick={onClose} className="absolute right-5 top-5 inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-white">
          <X className="h-5 w-5" />
        </button>

        <div className="pr-12">
          <div className="text-sm uppercase tracking-[0.25em] text-sky-300/80">{ru ? 'Связаться' : 'Contact'}</div>
          <h2 id="contact-modal-title" className="mt-4 text-3xl font-semibold">{ru ? 'Оставить заявку HEIMDALL' : 'Send a HEIMDALL request'}</h2>
          <p className="mt-4 text-sm leading-7 text-white/60">
            {isAuthenticated
              ? (ru ? 'Вы уже вошли в кабинет. Заявка будет отправлена как клиентский запрос без повторного ввода имени.' : 'You are signed in. The request will be sent as a client request without asking for your name again.')
              : (ru ? 'Расскажите о задаче, и мы свяжемся с вами.' : 'Tell us about your request and we will contact you.')}
          </p>
        </div>

        {isAuthenticated && (
          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#D6A84F]/25 bg-[#D6A84F]/10 p-4 text-sm leading-6 text-[#F7D784]">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0" />
            <div>
              {ru ? 'Заявка будет привязана к вашему аккаунту:' : 'This request will be linked to your account:'}<br />
              <span className="break-all text-white/80">{displayName || user?.email}</span>
            </div>
          </div>
        )}

        <form onSubmit={submit} className="mt-7 grid gap-4">
          {!isAuthenticated && (
            <input required autoComplete="name" aria-label={ru ? 'Ваше имя' : 'Your name'} value={form.name} onChange={(e) => update('name', e.target.value)} placeholder={ru ? 'Ваше имя' : 'Your name'} className="rounded-2xl border border-white/10 bg-black/25 px-5 py-4 text-white outline-none placeholder:text-white/35 focus:border-sky-300/40" />
          )}
          <input autoComplete="organization" aria-label={ru ? 'Компания' : 'Company'} value={form.company} onChange={(e) => update('company', e.target.value)} placeholder={ru ? 'Компания' : 'Company'} className="rounded-2xl border border-white/10 bg-black/25 px-5 py-4 text-white outline-none placeholder:text-white/35 focus:border-sky-300/40" />
          {!isAuthenticated && (
            <input required aria-label={ru ? 'Телефон, Telegram или email' : 'Phone, Telegram or email'} value={form.contact} onChange={(e) => update('contact', e.target.value)} placeholder={ru ? 'Телефон, Telegram или email' : 'Phone, Telegram or email'} className="rounded-2xl border border-white/10 bg-black/25 px-5 py-4 text-white outline-none placeholder:text-white/35 focus:border-sky-300/40" />
          )}

          <select aria-label={ru ? 'Тема заявки' : 'Request topic'} value={form.topic} onChange={(e) => update('topic', e.target.value)} className="rounded-2xl border border-white/10 bg-[#050816] px-5 py-4 text-white outline-none focus:border-sky-300/40">
            {options.map(topic => <option key={topic}>{topic}</option>)}
          </select>

          <textarea aria-label={ru ? 'Описание задачи' : 'Request details'} value={form.message} onChange={(e) => update('message', e.target.value)} placeholder={ru ? 'Коротко опишите задачу' : 'Briefly describe the task'} className="min-h-32 rounded-2xl border border-white/10 bg-black/25 px-5 py-4 text-white outline-none placeholder:text-white/35 focus:border-sky-300/40" />

          <button type="submit" disabled={status === 'loading'} className="inline-flex items-center justify-center gap-3 rounded-2xl bg-sky-500 px-7 py-4 font-semibold text-white shadow-[0_0_45px_rgba(56,189,248,0.30)] disabled:opacity-60">
            {status === 'loading' ? (ru ? 'Отправляем...' : 'Sending...') : (isAuthenticated ? (ru ? 'Отправить из кабинета' : 'Send from account') : (ru ? 'Отправить заявку' : 'Send request'))}
            <ArrowRight className="h-4 w-4" />
          </button>

          <div className="text-xs leading-6 text-white/45">
            {ru ? 'Нажимая кнопку, вы соглашаетесь с ' : 'By clicking the button, you agree to the '}
            <Link href="/personal-data-policy" className="underline">{ru ? 'обработкой персональных данных' : 'personal data policy'}</Link>
            {ru ? ' и ' : ' and '}
            <Link href="/privacy" className="underline">{ru ? 'политикой конфиденциальности' : 'privacy policy'}</Link>.
          </div>
        </form>

        {status === 'success' && (
          <div role="status" className="mt-5 flex items-start gap-3 rounded-2xl border border-emerald-300/20 bg-emerald-300/10 p-4 text-sm leading-6 text-emerald-100">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
            {isAuthenticated ? (ru ? 'Клиентский запрос отправлен. Мы получили его в кабинете.' : 'Client request sent. We received it in your account flow.') : (ru ? 'Заявка отправлена. Мы свяжемся с вами.' : 'Request sent. We will contact you.')}
          </div>
        )}

        {status === 'error' && (
          <div role="alert" className="mt-5 rounded-2xl border border-red-300/20 bg-red-300/10 p-4 text-sm leading-6 text-red-100">
            {ru ? 'Не удалось отправить заявку: ' : 'Could not send request: '}
            {errorMessage}
          </div>
        )}
      </div>
    </div>
  )
}
