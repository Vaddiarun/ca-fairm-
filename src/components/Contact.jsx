import { useState } from 'react'
import { company, salesContact } from '../data/site'

const interests = ['Web or mobile product', 'AI agent or chatbot', 'UI / UX design', 'IoT or embedded system', 'SAP or enterprise integration', 'Cloud & automation', 'IT / SAP / Microsoft skill pooling', 'Accounting & finance services', 'Manpower services', 'Not sure yet']

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', interest: interests[0], message: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const err = {}
    if (!form.name.trim()) err.name = 'Please enter your name.'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = 'Please enter a valid email address.'
    if (form.message.trim().length < 10) err.message = 'Tell us a little about your project (at least 10 characters).'
    setErrors(err)
    if (Object.keys(err).length) return
    // No backend yet: opens the visitor's email app with the enquiry filled in.
    // Swap this for Formspree / EmailJS / your API when ready.
    const body = `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nInterested in: ${form.interest}\n\n${form.message}`
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent('New project enquiry – ' + form.name)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  const field = 'mt-2 w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-[16px] text-ink outline-none transition focus:border-blue focus:ring-4 focus:ring-blue/15'

  return (
    <section id="contact" className="py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1240px] gap-16 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <div>
          <h2 className="font-serif text-[34px] font-medium leading-[1.08] tracking-tight sm:text-[44px]">Let’s talk about what you want to build</h2>
          <p className="mt-6 text-[17px] leading-relaxed text-slate-600">
            Share a few lines about your idea or problem. We reply within one working day with honest advice and next steps. The first consultation is free.
          </p>
          <dl className="mt-10 border-t border-ink text-[16px]">
            <div className="grid grid-cols-[7rem_minmax(0,1fr)] gap-4 border-b border-line py-4"><dt className="text-slate-500">Email</dt><dd><a href={`mailto:${company.email}`} className="hover:text-blue">{company.email}</a></dd></div>
            <div className="grid grid-cols-[7rem_minmax(0,1fr)] gap-4 border-b border-line py-4"><dt className="text-slate-500">Phone</dt><dd><a href={company.phoneHref} className="hover:text-blue">{company.phone}</a></dd></div>
            <div className="grid grid-cols-[7rem_minmax(0,1fr)] gap-4 border-b border-line py-4"><dt className="text-slate-500">Sales</dt><dd>{salesContact.name}, {salesContact.role}<br /><a href={`tel:${salesContact.phone.replace(/\s/g, '')}`} className="hover:text-blue">{salesContact.phone}</a></dd></div>
            <div className="grid grid-cols-[7rem_minmax(0,1fr)] gap-4 border-b border-line py-4"><dt className="text-slate-500">HR & careers</dt><dd><a href={`mailto:${company.hrEmail}`} className="hover:text-blue">{company.hrEmail}</a></dd></div>
            <div className="grid grid-cols-[7rem_minmax(0,1fr)] gap-4 border-b border-line py-4"><dt className="text-slate-500">WhatsApp</dt><dd><a href={company.whatsappHref} target="_blank" rel="noreferrer" className="hover:text-blue">Message us on WhatsApp</a></dd></div>
            <div className="grid grid-cols-[7rem_minmax(0,1fr)] gap-4 border-b border-line py-4"><dt className="text-slate-500">Office</dt><dd><address className="not-italic leading-relaxed">{company.address.map((l) => <span key={l} className="block">{l}</span>)}</address></dd></div>
          </dl>
        </div>

        <div className="rounded-lg border border-line bg-mist p-6 sm:p-10">
          {sent ? (
            <div className="flex h-full flex-col items-start justify-center py-12">
              <p className="font-serif text-[28px] font-medium">Thank you, {form.name.split(' ')[0]}.</p>
              <p className="mt-3 max-w-sm text-slate-600">Your email app should have opened with your message ready to send. We’ll reply within one working day.</p>
              <button onClick={() => setSent(false)} className="mt-6 font-medium text-blue hover:underline">Send another message</button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="text-[14px] font-medium">Full name</label>
                <input id="name" className={field} value={form.name} onChange={set('name')} autoComplete="name" aria-invalid={!!errors.name} aria-describedby="name-err" />
                {errors.name && <p id="name-err" className="mt-1.5 text-[14px] text-red-600">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="email" className="text-[14px] font-medium">Work email</label>
                <input id="email" type="email" className={field} value={form.email} onChange={set('email')} autoComplete="email" aria-invalid={!!errors.email} aria-describedby="email-err" />
                {errors.email && <p id="email-err" className="mt-1.5 text-[14px] text-red-600">{errors.email}</p>}
              </div>
              <div>
                <label htmlFor="phone" className="text-[14px] font-medium">Phone <span className="font-normal text-slate-500">(optional)</span></label>
                <input id="phone" type="tel" className={field} value={form.phone} onChange={set('phone')} autoComplete="tel" />
              </div>
              <div>
                <label htmlFor="interest" className="text-[14px] font-medium">Area of interest</label>
                <select id="interest" className={field} value={form.interest} onChange={set('interest')}>
                  {interests.map((i) => <option key={i}>{i}</option>)}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="message" className="text-[14px] font-medium">About your project</label>
                <textarea id="message" rows={5} className={field} value={form.message} onChange={set('message')} placeholder="What would you like to build or improve, and by when?" aria-invalid={!!errors.message} aria-describedby="message-err" />
                {errors.message && <p id="message-err" className="mt-1.5 text-[14px] text-red-600">{errors.message}</p>}
              </div>
              <button type="submit" className="rounded-md bg-blue px-6 py-3.5 font-medium text-white transition-colors hover:bg-blue-dark sm:col-span-2 sm:justify-self-start">
                Send enquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
