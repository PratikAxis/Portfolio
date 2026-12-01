import { useState } from 'react'
import { Copy, Check, Github, Linkedin, Send, Loader2, CheckCircle2, AlertCircle, Mail } from 'lucide-react'
import { person } from '../data/content'
import { Split, SectionLabel, Roll } from './Primitives'

const INITIAL = { name: '', email: '', subject: '', message: '', honey: '' }
const WEB3FORMS_KEY = (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || person.web3formsKey || '').trim()

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const [form, setForm] = useState(INITIAL)
  const [status, setStatus] = useState('idle') // 'idle' | 'sending' | 'sent' | 'error'
  const [errMsg, setErrMsg] = useState('')

  const copy = async () => {
    try { await navigator.clipboard.writeText(person.email); setCopied(true); setTimeout(() => setCopied(false), 2000) } catch {}
  }

  const onChange = e => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    if (status === 'error') setStatus('idle')
  }

  const mailtoHref = `mailto:${person.email}?subject=${encodeURIComponent(form.subject.trim() || `Message from ${form.name.trim() || 'Portfolio Visitor'}`)}&body=${encodeURIComponent(`${form.message.trim()}\n\nFrom: ${form.name.trim()} (${form.email.trim()})`)}`

  const onSubmit = async e => {
    e.preventDefault()
    if (form.honey) return
    const name = form.name.trim()
    const email = form.email.trim()
    const subject = form.subject.trim() || `Portfolio message from ${name}`
    const message = form.message.trim()

    if (!name || !email || !message) {
      setStatus('error')
      setErrMsg('Please fill in your name, email, and message.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus('error')
      setErrMsg('Please enter a valid email address.')
      return
    }

    setStatus('sending')
    setErrMsg('')
    const ctrl = new AbortController()
    const timer = setTimeout(() => ctrl.abort(), 10000)

    try {
      if (WEB3FORMS_KEY) {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          signal: ctrl.signal,
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            name,
            email,
            subject,
            from_name: `${name} (Portfolio)`,
            message,
            ...(form.honey ? { botcheck: true } : {}),
          }),
        })
        const data = await res.json().catch(() => ({}))
        if (!res.ok || !data.success) {
          throw new Error(data.message || 'Could not deliver message right now.')
        }
      } else {
        const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(person.email)}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          signal: ctrl.signal,
          body: JSON.stringify({
            name,
            email,
            subject,
            message,
            _subject: subject,
            _replyto: email,
            _captcha: 'false',
            _template: 'table',
            _honey: form.honey,
          }),
        })
        const data = await res.json().catch(() => ({}))
        if (!res.ok || data.success === 'false' || data.success === false) {
          const msg = String(data.message || '')
          if (msg.toLowerCase().includes('activation')) {
            throw new Error(`One-time activation pending: check ${person.email} (Inbox or Spam) and click "Activate Form" in the FormSubmit email, then submit again.`)
          }
          throw new Error(msg || 'Could not deliver message right now.')
        }
      }

      setStatus('sent')
      setForm(INITIAL)
    } catch (err) {
      setStatus('error')
      setErrMsg(
        err?.name === 'AbortError'
          ? 'Request timed out. Please try again or use your email app below.'
          : err?.message || 'Unable to send right now. You can send directly via your email app below.'
      )
    } finally {
      clearTimeout(timer)
    }
  }

  const fieldCls = 'w-full rounded-xl border border-line bg-[#060608] px-4 py-3 text-base text-paper placeholder:text-mute/70 transition-colors focus:border-accent focus:outline-none'

  return (
    <section id="contact" className="sec">
      <div className="wrap">
        <SectionLabel>Next chapter</SectionLabel>
        <Split className="display mt-10 text-[clamp(48px,10vw,170px)]" italic={['idea.']}>Something useful starts with an idea. Let's build it.</Split>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-start lg:gap-16">
          <div>
            <p className="reveal body">I'm open to AI/ML internship and full-time opportunities, technical collaborations and conversations about building useful software.</p>
            <div className="reveal mt-10 flex flex-wrap items-center gap-4">
              <a href={`mailto:${person.email}`} className="max-w-full text-[clamp(18px,2.3vw,34px)] font-medium tracking-tight underline decoration-line decoration-1 underline-offset-[10px] hover:decoration-accent">
                <Roll>{person.email}</Roll>
              </a>
              <button type="button" onClick={copy} className="cta" aria-live="polite">
                {copied ? <Check size={16} /> : <Copy size={16} />}{copied ? 'Copied' : 'Copy email'}
              </button>
            </div>
            <div className="reveal mt-8 flex flex-wrap gap-3">
              <a className="cta" href={person.github} target="_blank" rel="noreferrer noopener"><Github size={16} />GitHub</a>
              <a className="cta" href={person.linkedin} target="_blank" rel="noreferrer noopener"><Linkedin size={16} />LinkedIn</a>
            </div>
          </div>

          <div className="reveal rounded-2xl border border-line bg-panel p-6 sm:p-8">
            <div className="mb-6">
              <h3 className="h3">Send a direct message</h3>
              <p className="mt-2 text-sm sm:text-[15px] text-mute">Messages go directly to {person.email}.</p>
            </div>

            {status === 'sent' ? (
              <div role="status" aria-live="polite" className="rounded-xl border border-accent/35 bg-accent/10 p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 size={22} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                  <div>
                    <p className="text-lg font-medium text-paper">Message sent!</p>
                    <p className="mt-1 text-[15px] text-[#c9c6c0]">
                      Thanks for reaching out. Your message has been sent to {person.email}.
                    </p>
                    <button type="button" onClick={() => setStatus('idle')} className="cta mt-5">
                      Send another message
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="grid gap-5" noValidate>
                <input type="text" name="honey" value={form.honey} onChange={onChange} tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="label mb-2 block">Name</label>
                    <input id="contact-name" name="name" type="text" required autoComplete="name"
                      value={form.name} onChange={onChange} placeholder="Your name" className={fieldCls} />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="label mb-2 block">Email</label>
                    <input id="contact-email" name="email" type="email" required autoComplete="email"
                      value={form.email} onChange={onChange} placeholder="you@example.com" className={fieldCls} />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="label mb-2 block">Subject <span className="normal-case tracking-normal text-mute/80">(optional)</span></label>
                  <input id="contact-subject" name="subject" type="text"
                    value={form.subject} onChange={onChange} placeholder="Internship, collaboration, or project idea" className={fieldCls} />
                </div>

                <div>
                  <label htmlFor="contact-message" className="label mb-2 block">Message</label>
                  <textarea id="contact-message" name="message" rows={4} required
                    value={form.message} onChange={onChange} placeholder="Write your message here..." className={`${fieldCls} resize-y`} />
                </div>

                {status === 'error' && (
                  <div role="alert" className="flex flex-col gap-3 rounded-xl border border-red-400/35 bg-red-500/10 p-4 text-[15px] text-paper">
                    <div className="flex items-start gap-2.5">
                      <AlertCircle size={18} className="mt-0.5 shrink-0 text-red-300" aria-hidden="true" />
                      <span>{errMsg}</span>
                    </div>
                    <a href={mailtoHref} className="inline-flex w-fit items-center gap-2 text-sm text-accent underline underline-offset-4 hover:text-paper">
                      <Mail size={15} aria-hidden="true" />Open in email app instead
                    </a>
                  </div>
                )}

                <div className="pt-1">
                  <button type="submit" disabled={status === 'sending'} className="cta solid w-full justify-center sm:w-auto disabled:opacity-60">
                    {status === 'sending' ? <Loader2 size={16} className="animate-spin" aria-hidden="true" /> : <Send size={16} aria-hidden="true" />}
                    {status === 'sending' ? 'Sending...' : 'Send Message'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
