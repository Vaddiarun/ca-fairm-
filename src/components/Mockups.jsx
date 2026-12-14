// Product screens drawn in code, shown with sample data.
import {
  Search, Briefcase, CalendarDays, Users, BellRing, LayoutGrid, MessageSquare,
  MapPin, Star, Clock, ChefHat, Check, Send, Database, UserRound, PhoneCall,
  Zap, Sparkles, GitBranch, Mail, Wallet, UserPlus,
} from 'lucide-react'

/* ───────────── Court Life: desktop dashboard ───────────── */
const cases = [
  { cnr: 'TSHY010045122025', title: 'Reddy vs. State of Telangana', court: 'City Civil Court', next: '16 Dec, 10:30', status: 'Hearing', tone: 'bg-amber-50 text-amber-700' },
  { cnr: 'TSHY020018772024', title: 'Sri Lakshmi Traders vs. Kumar', court: 'Commercial Court', next: '18 Dec, 11:00', status: 'Evidence', tone: 'bg-blue-50 text-blue' },
  { cnr: 'TSRR030009412025', title: 'In re: Estate of P. Rao', court: 'District Court, RR', next: '20 Dec, 14:15', status: 'Arguments', tone: 'bg-violet-50 text-violet-700' },
  { cnr: 'TSHY010077302023', title: 'Prasad vs. Prasad', court: 'Family Court', next: '07 Jan, 10:00', status: 'Adjourned', tone: 'bg-slate-100 text-slate-600' },
]

export function CourtLifeDashboard() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-white text-[12px] shadow-[0_30px_80px_-30px_rgba(13,14,24,.35)]" aria-hidden="true">
      <div className="flex items-center gap-1.5 border-b border-line bg-mist px-3 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-slate-300" /><span className="h-2.5 w-2.5 rounded-full bg-slate-300" /><span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
        <span className="ml-3 rounded bg-white px-3 py-0.5 text-[11px] text-slate-500">app.courtlife.in/cases</span>
      </div>
      <div className="flex">
        <aside className="hidden w-40 shrink-0 border-r border-line p-3 sm:block">
          <p className="mb-4 font-serif text-[15px] font-semibold">Court Life</p>
          {[[LayoutGrid, 'Overview'], [Briefcase, 'Cases', true], [CalendarDays, 'Hearings'], [Users, 'Clients'], [BellRing, 'Reminders'], [UserRound, 'Team']].map(([I, l, on]) => (
            <p key={l} className={`mb-1 flex items-center gap-2 rounded-md px-2 py-1.5 ${on ? 'bg-blue text-white' : 'text-slate-600'}`}><I size={13} />{l}</p>
          ))}
        </aside>
        <div className="min-w-0 flex-1 p-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-[15px] font-semibold">Cases</p>
              <p className="text-slate-500">Rao & Associates · 142 active</p>
            </div>
            <span className="flex items-center gap-2 rounded-md border border-line px-2.5 py-1.5 text-slate-400"><Search size={13} />Search by CNR number</span>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2">
            {[['Hearings this week', '17'], ['Reminders sent today', '46'], ['Clients notified', '100%']].map(([k, v]) => (
              <div key={k} className="rounded-lg border border-line p-2.5">
                <p className="text-[10.5px] text-slate-500">{k}</p>
                <p className="mt-0.5 text-[17px] font-semibold">{v}</p>
              </div>
            ))}
          </div>
          <table className="mt-4 w-full text-left">
            <thead className="text-[10.5px] text-slate-500">
              <tr className="border-b border-line"><th className="py-2 font-medium">CNR / Case</th><th className="hidden py-2 font-medium md:table-cell">Court</th><th className="py-2 font-medium">Next hearing</th><th className="py-2 font-medium">Stage</th></tr>
            </thead>
            <tbody>
              {cases.map((c) => (
                <tr key={c.cnr} className="border-b border-line last:border-0">
                  <td className="py-2 pr-2"><p className="font-medium">{c.title}</p><p className="font-mono text-[10px] text-slate-400">{c.cnr}</p></td>
                  <td className="hidden py-2 text-slate-600 md:table-cell">{c.court}</td>
                  <td className="py-2 text-slate-600">{c.next}</td>
                  <td className="py-2"><span className={`rounded px-1.5 py-0.5 text-[10.5px] font-medium ${c.tone}`}>{c.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

/* ───────────── Phone frame ───────────── */
export function Phone({ children, className = '' }) {
  return (
    <div className={`w-[248px] shrink-0 rounded-[2.4rem] bg-ink p-2 shadow-[0_30px_70px_-25px_rgba(13,14,24,.5)] ${className}`} aria-hidden="true">
      <div className="relative h-[500px] overflow-hidden rounded-[2rem] bg-white text-left text-[12px]">
        <div className="absolute left-1/2 top-2 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-ink" />
        <div className="flex justify-between px-6 pt-2.5 text-[10px] font-semibold"><span>9:41</span><span>5G</span></div>
        {children}
      </div>
    </div>
  )
}

/* ───────────── GoHomeyy: customer app ───────────── */
const dishes = [
  { dish: 'Gongura Chicken Thali', chef: 'Lakshmi’s Kitchen', price: 180, rating: 4.8, time: '30 min', color: 'from-orange-200 to-amber-100' },
  { dish: 'Ghee Pesarattu & Upma', chef: 'Amma Tiffins', price: 90, rating: 4.9, time: '20 min', color: 'from-lime-200 to-emerald-100' },
  { dish: 'Hyderabadi Veg Biryani', chef: 'Fathima’s Home Food', price: 160, rating: 4.7, time: '40 min', color: 'from-yellow-200 to-orange-100' },
]

export function GoHomeyyUser() {
  return (
    <Phone>
      <div className="px-4 pt-4">
        <p className="flex items-center gap-1 text-[10.5px] text-slate-500"><MapPin size={11} />Delivering to Kondapur</p>
        <p className="mt-1 font-serif text-[19px] font-semibold leading-tight">Home food, cooked<br />near you today</p>
        <p className="mt-3 flex items-center gap-2 rounded-xl bg-mist px-3 py-2 text-slate-400"><Search size={13} />Search dishes or chefs</p>
        <div className="mt-3 flex gap-1.5">
          {['Meals', 'Tiffins', 'Biryani', 'Sweets'].map((c, i) => <span key={c} className={`rounded-full px-2.5 py-1 text-[10.5px] ${i === 0 ? 'bg-[#e8590c] text-white' : 'border border-line text-slate-600'}`}>{c}</span>)}
        </div>
        <p className="mt-4 text-[11px] font-semibold">Popular home chefs</p>
        <div className="mt-2 space-y-2.5">
          {dishes.map((d) => (
            <div key={d.dish} className="flex gap-2.5 rounded-xl border border-line p-2">
              <div className={`h-14 w-14 shrink-0 rounded-lg bg-gradient-to-br ${d.color}`} />
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold">{d.dish}</p>
                <p className="flex items-center gap-1 text-[10.5px] text-slate-500"><ChefHat size={11} />{d.chef}</p>
                <p className="mt-1 flex items-center gap-2 text-[10.5px] text-slate-600"><span className="flex items-center gap-0.5"><Star size={10} className="fill-amber-400 text-amber-400" />{d.rating}</span><span className="flex items-center gap-0.5"><Clock size={10} />{d.time}</span><span className="ml-auto font-semibold text-ink">₹{d.price}</span></p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-xl bg-[#e8590c] px-3 py-2.5 text-white">
        <span className="text-[11px]">2 items · ₹270</span><span className="text-[11px] font-semibold">View cart</span>
      </div>
    </Phone>
  )
}

/* ───────────── GoHomeyy: chef app ───────────── */
const orders = [
  { id: '#2041', items: '2 × Gongura Chicken Thali', who: 'Ravi K.', state: 'New', tone: 'bg-[#e8590c] text-white' },
  { id: '#2039', items: '1 × Veg Meals, 1 × Curd', who: 'Sneha P.', state: 'Preparing', tone: 'bg-amber-100 text-amber-800' },
  { id: '#2036', items: '3 × Chapati Combo', who: 'Arjun M.', state: 'Picked up', tone: 'bg-emerald-100 text-emerald-800' },
]

export function GoHomeyyChef() {
  return (
    <Phone>
      <div className="px-4 pt-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[10.5px] text-slate-500">GoHomeyy Chef</p>
            <p className="font-serif text-[17px] font-semibold">Lakshmi’s Kitchen</p>
          </div>
          <span className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-2 py-1 text-[10px] font-medium text-emerald-700"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />Open</span>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <div className="rounded-xl bg-ink p-3 text-white"><p className="text-[10px] text-white/60">Today’s earnings</p><p className="mt-0.5 text-[18px] font-semibold">₹4,320</p></div>
          <div className="rounded-xl bg-mist p-3"><p className="text-[10px] text-slate-500">Orders today</p><p className="mt-0.5 text-[18px] font-semibold">18</p></div>
        </div>
        <p className="mt-4 text-[11px] font-semibold">Live orders</p>
        <div className="mt-2 space-y-2">
          {orders.map((o) => (
            <div key={o.id} className="rounded-xl border border-line p-2.5">
              <div className="flex items-center justify-between"><span className="font-semibold">{o.id}</span><span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${o.tone}`}>{o.state}</span></div>
              <p className="mt-1 text-slate-600">{o.items}</p>
              <p className="text-[10.5px] text-slate-400">for {o.who}</p>
            </div>
          ))}
        </div>
      </div>
    </Phone>
  )
}

/* ───────────── JSK Assist: AI agent console ───────────── */
export function AssistChat() {
  return (
    <div className="grid overflow-hidden rounded-xl border border-white/10 bg-[#161827] text-[12px] text-slate-200 shadow-[0_30px_80px_-30px_rgba(0,0,0,.6)] md:grid-cols-[1.35fr_1fr]" aria-hidden="true">
      <div className="p-4">
        <div className="flex items-center gap-2 border-b border-white/10 pb-3">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-emerald-600 text-white"><MessageSquare size={14} /></span>
          <div><p className="font-semibold text-white">Priya Sharma</p><p className="text-[10.5px] text-slate-400">WhatsApp · handled by JSK Assist</p></div>
        </div>
        <div className="mt-3 space-y-2.5">
          <p className="ml-auto max-w-[80%] rounded-xl rounded-tr-sm bg-emerald-700/60 px-3 py-2">Hi, my order #58213 hasn’t arrived. Can you check?</p>
          <div className="max-w-[85%] rounded-xl rounded-tl-sm bg-white/10 px-3 py-2">
            <p>It left the warehouse yesterday and is out for delivery today. Expected by <b className="text-white">6 PM</b>.</p>
            <p className="mt-2 rounded-lg bg-white/5 px-2 py-1.5 text-[11px] text-slate-300">Tracking · BlueDart 7749201183 · Out for delivery</p>
          </div>
          <p className="ml-auto max-w-[80%] rounded-xl rounded-tr-sm bg-emerald-700/60 px-3 py-2">I won’t be home. Can it come tomorrow?</p>
          <p className="max-w-[85%] rounded-xl rounded-tl-sm bg-white/10 px-3 py-2">Done. I’ve rescheduled delivery to tomorrow, 10 AM–1 PM, and sent the new slot to your email.</p>
        </div>
        <div className="mt-3 flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-slate-500">Type a message<Send size={13} className="ml-auto" /></div>
      </div>
      <div className="border-t border-white/10 bg-black/20 p-4 md:border-l md:border-t-0">
        <p className="text-[10.5px] font-semibold text-slate-400">Agent actions</p>
        <ul className="mt-3 space-y-3">
          {[
            [Database, 'Looked up order #58213', 'Order system'],
            [PhoneCall, 'Fetched courier status', 'BlueDart API'],
            [CalendarDays, 'Rescheduled delivery slot', 'Courier API'],
            [Send, 'Sent confirmation email', 'Email'],
          ].map(([I, t, s]) => (
            <li key={t} className="flex gap-2.5">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md bg-white/10"><I size={12} /></span>
              <div><p className="text-slate-100">{t}</p><p className="text-[10.5px] text-slate-500">{s}</p></div>
              <Check size={13} className="ml-auto mt-0.5 shrink-0 text-emerald-400" />
            </li>
          ))}
        </ul>
        <div className="mt-5 rounded-lg border border-white/10 p-3">
          <p className="text-[10.5px] text-slate-400">Resolved without a human</p>
          <p className="mt-0.5 text-[18px] font-semibold text-white">1 min 42 s</p>
        </div>
      </div>
    </div>
  )
}

/* ───────────── JSK Flow: agent workflow builder ───────────── */
function Node({ icon: I, kind, title, sub, tone = 'border-line bg-white', ai = false }) {
  return (
    <div className={`w-full rounded-lg border px-3 py-2.5 shadow-sm ${tone}`}>
      <p className={`flex items-center gap-1.5 text-[10px] font-medium ${ai ? 'text-blue' : 'text-slate-500'}`}><I size={11} />{kind}</p>
      <p className="mt-0.5 font-semibold">{title}</p>
      {sub && <p className="text-[10.5px] text-slate-500">{sub}</p>}
    </div>
  )
}
const Wire = () => <div className="mx-auto h-5 w-px bg-slate-300" />

export function FlowBuilder() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-white text-[12px] shadow-[0_30px_80px_-30px_rgba(13,14,24,.35)]" aria-hidden="true">
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
        <p className="font-semibold">Lead follow-up <span className="ml-2 rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-medium text-emerald-700">Live</span></p>
        <p className="text-[11px] text-slate-500">Last run 2 min ago</p>
      </div>
      <div className="grid md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <div className="bg-[radial-gradient(#e3e5ea_1px,transparent_1px)] [background-size:16px_16px] p-5">
          <div className="mx-auto max-w-[300px]">
            <Node icon={Zap} kind="Trigger" title="New enquiry from website form" />
            <Wire />
            <Node icon={Sparkles} kind="AI agent" ai title="Read enquiry and score the lead" sub="Budget, urgency, fit → score 0–100" tone="border-blue/40 bg-blue/[0.04]" />
            <Wire />
            <Node icon={GitBranch} kind="Decision" title="Score above 70?" />
            <div className="mx-auto h-4 w-1/2 border-x border-t border-slate-300" />
            <div className="grid grid-cols-2 gap-2">
              <Node icon={CalendarDays} kind="Yes" title="Book a call" sub="Calendar + WhatsApp" />
              <Node icon={Mail} kind="No" title="Add to nurture" sub="3-email sequence" />
            </div>
            <Wire />
            <Node icon={Database} kind="Action" title="Update CRM and notify sales" />
          </div>
        </div>
        <div className="border-t border-line p-4 md:border-l md:border-t-0">
          <p className="text-[10.5px] font-semibold text-slate-500">This week</p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {[['Runs', '1,284'], ['Hours saved', '46'], ['Calls booked', '38'], ['Needs review', '3']].map(([k, v]) => (
              <div key={k} className="rounded-lg bg-mist p-2.5"><p className="text-[10px] text-slate-500">{k}</p><p className="text-[16px] font-semibold">{v}</p></div>
            ))}
          </div>
          <p className="mt-4 text-[10.5px] font-semibold text-slate-500">Recent runs</p>
          <ul className="mt-2 space-y-2">
            {[['Kiran Rao', 'Score 86 · call booked', 'text-emerald-600'], ['Meena S.', 'Score 41 · nurture', 'text-slate-500'], ['Apex Traders', 'Score 72 · call booked', 'text-emerald-600']].map(([n, r, t]) => (
              <li key={n} className="flex items-center justify-between border-b border-line pb-2 last:border-0"><span className="font-medium">{n}</span><span className={`text-[10.5px] ${t}`}>{r}</span></li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

/* ───────────── HR Portal ───────────── */
const leaves = [
  { who: 'Ravi Teja', type: 'Casual leave', when: '18–19 Dec' },
  { who: 'Sneha Reddy', type: 'Sick leave', when: '16 Dec' },
  { who: 'Arjun M.', type: 'Work from home', when: '20 Dec' },
]

export function HRPortal() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-white text-[12px] shadow-[0_30px_80px_-30px_rgba(13,14,24,.35)]" aria-hidden="true">
      <div className="flex">
        <aside className="hidden w-36 shrink-0 bg-ink p-3 text-slate-300 sm:block">
          <p className="mb-4 font-serif text-[15px] font-semibold text-white">HR Portal</p>
          {[[LayoutGrid, 'Dashboard', true], [Users, 'Employees'], [Clock, 'Attendance'], [CalendarDays, 'Leave'], [Wallet, 'Payroll'], [UserPlus, 'Hiring']].map(([I, l, on]) => (
            <p key={l} className={`mb-1 flex items-center gap-2 rounded-md px-2 py-1.5 ${on ? 'bg-white/15 text-white' : ''}`}><I size={13} />{l}</p>
          ))}
        </aside>
        <div className="min-w-0 flex-1 p-4">
          <p className="text-[15px] font-semibold">Good morning, Anita</p>
          <p className="text-slate-500">Monday, 14 December</p>
          <div className="mt-3 grid grid-cols-4 gap-2">
            {[['Employees', '64'], ['Present', '58'], ['On leave', '3'], ['Open roles', '4']].map(([k, v]) => (
              <div key={k} className="rounded-lg border border-line p-2"><p className="text-[10px] text-slate-500">{k}</p><p className="text-[16px] font-semibold">{v}</p></div>
            ))}
          </div>
          <div className="mt-3 grid gap-3 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
            <div>
              <p className="text-[10.5px] font-semibold text-slate-500">Leave requests</p>
              <ul className="mt-1.5">
                {leaves.map((l) => (
                  <li key={l.who} className="flex items-center justify-between gap-2 border-b border-line py-2 last:border-0">
                    <div className="min-w-0"><p className="truncate font-medium">{l.who}</p><p className="text-[10.5px] text-slate-500">{l.type} · {l.when}</p></div>
                    <span className="shrink-0 rounded bg-ink px-2 py-1 text-[10.5px] font-medium text-white">Approve</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-lg bg-mist p-2.5">
              <p className="flex items-center gap-1.5 text-[10.5px] font-semibold text-blue"><Sparkles size={11} />HR assistant</p>
              <p className="mt-2 ml-auto w-fit max-w-[90%] rounded-lg rounded-tr-sm bg-blue px-2 py-1.5 text-white">How many casual leaves do I have left?</p>
              <p className="mt-1.5 max-w-[95%] rounded-lg rounded-tl-sm bg-white px-2 py-1.5">You have <b>5 of 12</b> casual leaves left for 2026. Want me to apply for 24 Dec?</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
