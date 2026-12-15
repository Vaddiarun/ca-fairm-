import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, Send, Check, Loader2 } from 'lucide-react'
import { company, leadForm } from '../data/site'

const needs = ['Web or mobile app', 'AI agent or chatbot', 'Automation', 'UI / UX design', 'IoT or embedded', 'SAP / enterprise', 'IT, SAP or Microsoft resources', 'Accounting & finance', 'Manpower services', 'Something else']
const times = ['Today', 'Tomorrow morning', 'Tomorrow evening', 'Any time this week']

const isEmail = (v) => /^\S+@\S+\.\S+$/.test(v)
const isPhone = (v) => {
  const d = v.replace(/\D/g, '').replace(/^91(?=\d{10}$)/, '').replace(/^0(?=\d{10}$)/, '')
  return d.length === 10
}

// Conversation steps: each asks one question
const steps = {
  name: { q: 'Happy to set up a free consultation. What’s your name?', input: 'text', placeholder: 'Your name', check: (v) => v.trim().length >= 2 || 'Please enter your name.' },
  contact: { q: (d) => `Thanks, ${d.name.split(' ')[0]}. What’s the best phone number or email to reach you?`, input: 'text', placeholder: 'Phone or email', check: (v) => isEmail(v.trim()) || isPhone(v) || 'Please enter a 10-digit phone number or a valid email.' },
  need: { q: 'What would you like to build or improve?', chips: needs },
  details: { q: 'In a line or two, tell us a bit more. (Optional, type “skip” to skip)', input: 'text', placeholder: 'e.g. A delivery app for our restaurant', check: () => true },
  time: { q: 'When is a good time for our team to call you?', chips: times },
}
const baseOrder = ['name', 'contact', 'need', 'details', 'time']

export default function BookingChat({ onBack, presetNeed = '' }) {
  // When opened from "Request profiles", the need is already known, so that question is skipped
  const order = presetNeed ? baseOrder.filter((k) => k !== 'need') : baseOrder
  const firstQ = !presetNeed ? steps.name.q
    : presetNeed.startsWith('IT') ? 'Happy to help you find the right people. What’s your name?'
    : `Happy to send you a quote for ${presetNeed.toLowerCase()}. What’s your name?`
  const [data, setData] = useState(presetNeed ? { need: presetNeed } : {})
  const [stepIdx, setStepIdx] = useState(0)
  const [msgs, setMsgs] = useState([{ from: 'bot', text: firstQ }])
  const [value, setValue] = useState('')
  const [error, setError] = useState('')
  const [status, setStatus] = useState('asking') // asking | review | sending | sent | failed
  const list = useRef(null)
  const input = useRef(null)

  useEffect(() => { list.current?.scrollTo({ top: list.current.scrollHeight, behavior: 'smooth' }) }, [msgs, status])
  useEffect(() => { input.current?.focus() }, [stepIdx])

  const key = order[stepIdx]
  const step = steps[key]

  const answer = (raw) => {
    const v = raw.trim()
    if (step.check) {
      const ok = step.check(v)
      if (ok !== true) { setError(ok); return }
    }
    setError('')
    const val = key === 'details' && /^skip$/i.test(v) ? '' : v
    const next = { ...data, [key]: val }
    setData(next)
    const out = [...msgs, { from: 'user', text: val || 'Skip' }]
    setValue('')
    if (stepIdx + 1 < order.length) {
      const nk = order[stepIdx + 1]
      const q = typeof steps[nk].q === 'function' ? steps[nk].q(next) : steps[nk].q
      setMsgs([...out, { from: 'bot', text: q }])
      setStepIdx(stepIdx + 1)
    } else {
      setMsgs([...out, { from: 'bot', text: 'Here’s your request. Shall I send it to our team?' }])
      setStatus('review')
    }
  }

  const send = async () => {
    setStatus('sending')
    try {
      if (!leadForm.accessKey) throw new Error('not configured')
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: leadForm.accessKey,
          subject: `New consultation request: ${data.name}`,
          from_name: 'JSK website assistant',
          name: data.name,
          contact: data.contact,
          ...(isEmail(data.contact) ? { email: data.contact } : {}),
          interested_in: data.need,
          details: data.details || '(not given)',
          preferred_call_time: data.time,
          page: window.location.href,
          botcheck: '',
        }),
      })
      const json = await res.json()
      if (!json.success) throw new Error(json.message || 'failed')
      setStatus('sent')
      setMsgs((m) => [...m, { from: 'bot', text: `Done! Our team will contact you ${data.time === 'Any time this week' ? 'this week' : data.time.toLowerCase()} on ${data.contact}. Talk soon.` }])
    } catch {
      setStatus('failed')
    }
  }

  const waText = encodeURIComponent(`Hi JSK, I'd like a free consultation.\nName: ${data.name}\nContact: ${data.contact}\nInterested in: ${data.need}\nDetails: ${data.details || '-'}\nBest time: ${data.time}`)

  return (
    <div className="flex h-[min(30rem,62vh)] flex-col">
      <div className="flex items-center gap-2 border-b border-line pb-3">
        <button onClick={onBack} className="grid h-9 w-9 place-items-center rounded-md text-slate-500 hover:bg-mist" aria-label="Back to menu"><ArrowLeft size={18} /></button>
        <div>
          <p className="text-[15px] font-semibold leading-tight">{!presetNeed ? 'Book a free consultation' : presetNeed.startsWith('IT') ? 'Request profiles' : 'Request a quote'}</p>
          <p className="text-[12px] text-slate-500">Takes under a minute</p>
        </div>
      </div>

      <div ref={list} className="flex-1 space-y-2 overflow-y-auto py-3" aria-live="polite">
        {msgs.map((m, i) => (
          <p key={i} className={`w-fit max-w-[85%] rounded-xl px-3 py-2 text-[14px] leading-snug ${m.from === 'bot' ? 'rounded-tl-sm bg-mist text-ink' : 'ml-auto rounded-tr-sm bg-blue text-white'}`}>{m.text}</p>
        ))}

        {(status === 'review' || status === 'sending') && (
          <div className="rounded-lg border border-line p-3 text-[13.5px]">
            <dl className="space-y-1">
              {[['Name', data.name], ['Contact', data.contact], ['Interested in', data.need], ['Details', data.details || '—'], ['Best time', data.time]].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-2"><dt className="text-slate-500">{k}</dt><dd className="break-words">{v}</dd></div>
              ))}
            </dl>
          </div>
        )}

        {status === 'failed' && (
          <div className="rounded-xl rounded-tl-sm bg-amber-50 px-3 py-2 text-[14px] text-amber-900">
            Sorry, I couldn’t send that just now. You can reach our team directly:
            <a href={`https://wa.me/${company.whatsappHref.split('/').pop()}?text=${waText}`} target="_blank" rel="noreferrer" className="mt-2 block font-medium text-blue underline">Send these details on WhatsApp</a>
            <span className="mt-1 block">or call {company.phone}</span>
          </div>
        )}
        {status === 'sent' && <p className="flex items-center gap-2 text-[13px] text-emerald-700"><Check size={15} />Request sent to the JSK team</p>}
      </div>

      {status === 'asking' && step.chips && (
        <div className="flex flex-wrap gap-1.5 border-t border-line pt-3">
          {step.chips.map((c) => (
            <button key={c} onClick={() => answer(c)} className="min-h-9 rounded-full border border-line px-3 text-[13.5px] transition-colors hover:border-blue hover:text-blue">{c}</button>
          ))}
        </div>
      )}

      {status === 'asking' && step.input && (
        <form onSubmit={(e) => { e.preventDefault(); answer(value) }} className="border-t border-line pt-3">
          <div className="flex gap-2">
            <label htmlFor="bot-input" className="sr-only">{typeof step.q === 'string' ? step.q : 'Your answer'}</label>
            <input
              id="bot-input" ref={input} value={value} onChange={(e) => { setValue(e.target.value); setError('') }}
              placeholder={key === 'details' && presetNeed ? (presetNeed.startsWith('IT') ? 'e.g. 2 React developers, 3+ years, 6 months' : presetNeed.startsWith('Manpower') ? 'e.g. 20 warehouse staff in Hyderabad from Jan' : 'e.g. monthly GST filing and bookkeeping') : step.placeholder} autoComplete={key === 'name' ? 'name' : 'off'}
              className="min-w-0 flex-1 rounded-md border border-slate-300 px-3 py-2.5 text-[16px] outline-none focus:border-blue focus:ring-4 focus:ring-blue/15"
              aria-invalid={!!error} aria-describedby="bot-err"
            />
            <button type="submit" className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-blue text-white hover:bg-blue-dark" aria-label="Send"><Send size={17} /></button>
          </div>
          {error && <p id="bot-err" className="mt-1.5 text-[13px] text-red-600">{error}</p>}
        </form>
      )}

      {(status === 'review' || status === 'sending') && (
        <div className="grid grid-cols-2 gap-2 border-t border-line pt-3">
          <button onClick={() => { setData(presetNeed ? { need: presetNeed } : {}); setStepIdx(0); setMsgs([{ from: 'bot', text: firstQ }]); setStatus('asking') }} className="min-h-11 rounded-md border border-line text-[14px] hover:border-ink" disabled={status === 'sending'}>Start over</button>
          <button onClick={send} disabled={status === 'sending'} className="flex min-h-11 items-center justify-center gap-2 rounded-md bg-blue text-[14px] font-medium text-white hover:bg-blue-dark disabled:opacity-70">
            {status === 'sending' ? <><Loader2 size={16} className="animate-spin" />Sending…</> : 'Send request'}
          </button>
        </div>
      )}

      {(status === 'sent' || status === 'failed') && (
        <button onClick={onBack} className="min-h-11 rounded-md border border-line text-[14px] hover:border-ink">Back to menu</button>
      )}
    </div>
  )
}
