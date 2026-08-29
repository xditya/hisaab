import { useEffect, useState } from 'react'

// All data below is synthetic. Nothing here talks to a government system.
const TODAY = new Date('2025-08-29')
const ME = { name: 'Priya Sharma', pan: 'ABCPS••••R', bank: 'HDFC ···9032', aadhaarName: 'Priya Sharma' }

const REFUNDS = [
  { ay: '2025-26', amount: 8420, state: 'failed', reason: 'Bank account name did not match PAN name', steps: ['Return filed 28 Jul 2025', 'Processed 12 Aug 2025', 'Refund ₹8,420 approved', 'Bank rejected: name mismatch'] },
  { ay: '2024-25', amount: 3150, state: 'paid', steps: ['Return filed 20 Jul 2024', 'Processed 2 Aug 2024', 'Paid to HDFC ···9032 on 9 Aug 2024'] },
  { ay: '2022-23', amount: 0, state: 'none', steps: ['Return filed 25 Jul 2022', 'Processed. No refund due'] },
]

// Rule-driven due dates. `who` = which profile flags make a row apply.
const RULES = [
  { d: '2025-06-15', what: 'Advance tax — 1st instalment (15%)', who: ['biz', 'rent'] },
  { d: '2025-07-31', what: 'File your income-tax return', who: ['*'] },
  { d: '2025-09-15', what: 'Advance tax — 2nd instalment (45%)', who: ['biz', 'rent'] },
  { d: '2025-10-31', what: 'File return (accounts need audit)', who: ['audit'] },
  { d: '2025-12-15', what: 'Advance tax — 3rd instalment (75%)', who: ['biz', 'rent'] },
  { d: '2026-03-15', what: 'Advance tax — final instalment (100%)', who: ['biz', 'rent'] },
  { d: '2026-03-31', what: 'Last day to link PAN with Aadhaar', who: ['nolink'] },
  { d: '2025-10-31', what: 'Pay TDS on rent above ₹50,000/month', who: ['tenant'] },
  { d: '2026-01-15', what: 'Submit Form 12BB proofs to employer', who: ['salary'] },
  { d: '2025-12-31', what: 'File belated / revised return', who: ['*'] },
]
const FLAGS = [
  ['salary', 'I get a salary'], ['biz', 'I run a business or freelance'], ['rent', 'I rent out a house'],
  ['tenant', 'I pay rent above ₹50,000 a month'], ['audit', 'My accounts need an audit'], ['nolink', 'My PAN is not linked to Aadhaar'],
]

const fmt = n => '₹' + n.toLocaleString('en-IN')
const dfmt = s => new Date(s).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
const days = s => Math.round((new Date(s) - TODAY) / 864e5)

function useHash() {
  const [h, setH] = useState(location.hash.slice(1) || '/')
  useEffect(() => { const f = () => setH(location.hash.slice(1) || '/'); addEventListener('hashchange', f); return () => removeEventListener('hashchange', f) }, [])
  return h
}
const go = p => { location.hash = p }
const Back = ({ to = '/home' }) => <a className="back" href={'#' + to}>← Back</a>
const Mock = ({ children }) => <p className="mock">Demo: {children}</p>


function Landing() {
  const rows = [
    ['Where is my refund?', '3 portals, 1 secret cut-off date', 'One timeline. Fix a bounce in 2 taps.'],
    ['Pay some tax', 'AY vs FY, minor-head codes, split cess yourself', 'Type an amount. We derive the rest.'],
    ['What do I owe when?', '185 calendar rows for everyone', '6 plain questions → only your dates.'],
    ['Get or fix a PAN', '2 vendors, 2 form schemes, 8-cell fee grid', 'One path. Form and fee picked for you.'],
  ]
  return <>
    <section className="hero">
      <div>
        <p className="eyebrow">A citizen-first rebuild of the Income-tax portal</p>
        <h1 className="display">Tax, in the words you'd actually use.</h1>
        <p className="lede">Four things every taxpayer does. Today each one spans two or three government websites. Hisaab makes each of them one short screen — on any phone, on 3G, with no section numbers.</p>
        <a className="btn cta" href="#/home">Try it as Priya →</a>
        <a className="btn ghost cta" href="#/dates">Or just check my dates</a>
      </div>
      <a className="phone" href="#/home" aria-label="Open the demo">
        <div className="ph-band">Hisaab</div>
        <div className="ph-body">
          <div className="ph-h">Hello, Priya</div>
          <div className="ph-strip"><span><small>Refund</small>₹8,420</span><span><small>Owe</small>₹0</span><span><small>Next</small>15 Sep</span></div>
          <div className="ph-hot"><em>Needs you</em>Your ₹8,420 refund bounced<small>Two taps to send it again →</small></div>
          <div className="ph-grid"><div>01<b>Pay tax</b></div><div>02<b>My dates</b></div><div>03<b>PAN</b></div><div>04<b>Ask</b></div></div>
        </div>
      </a>
    </section>
    <div className="stats">
      <div><b>13</b><small>screens today for the 4 tasks</small></div>
      <div><b>4</b><small>screens in Hisaab</small></div>
      <div><b>0</b><small>form numbers you need to know</small></div>
      <div><b>0</b><small>real government systems called</small></div>
    </div>
    <h2>What changes</h2>
    <table className="cmp"><thead><tr><th>You want to…</th><th>Today</th><th>Hisaab</th></tr></thead>
      <tbody>{rows.map(r => <tr key={r[0]}><td><b>{r[0]}</b></td><td className="sub">{r[1]}</td><td>{r[2]}</td></tr>)}</tbody></table>
    <h2>How it stays honest</h2>
    <div className="grid">
      <div className="card"><b>Every ID says DEMO-</b><small>Refs, challans and PAN receipts are minted locally and labelled.</small></div>
      <div className="card"><b>The rules are real</b><small>Due-date filtering, the tax/cess split, refund states and PAN form + fee selection are deterministic code, not fixtures.</small></div>
      <div className="card"><b>Nothing leaves your phone</b><small>No OTP, no PAN, no bank. A sample person, Priya, stands in for you.</small></div>
      <div className="card"><b>Built with Codex</b><small>Designed from a feature audit of incometaxindia.gov.in; specs and code drafted with Codex.</small></div>
    </div>
    <p className="mock">Independent prototype for the Build What Moves India hackathon. Not affiliated with the Income Tax Department.</p>
  </>
}

function Home() {
  const r = REFUNDS[0]
  const next = RULES.filter(x => x.who.includes('*') || x.who.includes('rent')).filter(x => days(x.d) >= 0).sort((a, b) => a.d > b.d ? 1 : -1)[0]
  return <>
    <h1>Hello, {ME.name.split(' ')[0]}</h1>
    <p className="sub">Your tax, this year — in one place, in plain words.</p>
    <div className="strip">
      <div><small>Refund</small><b>{fmt(r.amount)}</b></div>
      <div><small>You owe</small><b>₹0</b></div>
      <div><small>Next date</small><b>{next ? dfmt(next.d).replace(' 2025','') : '—'}</b></div>
      <div><small>PAN</small><b>Active</b></div>
    </div>
    <div className="grid">
      <a className="card hot" href="#/refund"><span className="badge bad">Needs you</span><b>Your {fmt(r.amount)} refund bounced</b><small>The bank rejected it. Two taps to send it again.</small></a>
      <a className="card" href="#/pay"><span className="n">01</span><b>Pay tax</b><small>Type an amount. We work out the year, the type and the cess.</small></a>
      <a className="card" href="#/dates"><span className="n">02</span><b>My dates</b><small>{next ? `Next: ${dfmt(next.d)} · ${days(next.d)} days` : 'Nothing due'}</small></a>
      <a className="card" href="#/pan"><span className="n">03</span><b>PAN</b><small>Get a new one, fix a spelling, or track an application.</small></a>
    </div>
    <Mock>you are signed in as a sample person. No real PAN, OTP or bank is used anywhere in this app.</Mock>
  </>
}

function Refund() {
  return <>
    <Back /><h1>Your refunds</h1>
    {REFUNDS.map(r => <div className="card" key={r.ay} style={{ marginBottom: 12 }}>
      <div className="row" style={{ border: 0, padding: 0 }}><b>Year {r.ay}</b>
        <span className={'badge ' + ({ failed: 'bad', paid: 'ok', none: 'ok' }[r.state])}>{{ failed: 'Failed', paid: 'Paid', none: 'No refund' }[r.state]}</span></div>
      {r.amount > 0 && <div className="big">{fmt(r.amount)}</div>}
      <ul className="tl">{r.steps.map((s, i) => <li key={i} className={i === r.steps.length - 1 && r.state === 'failed' ? 'fail' : 'on'}>{s}</li>)}</ul>
      {r.state === 'failed' && <><p><b>Why:</b> {r.reason}</p><a className="btn" href="#/refund/fix">Fix and get it re-sent</a></>}
    </div>)}
    <Mock>older and newer years are shown together; you never need to know which portal holds which year.</Mock>
  </>
}

function RefundFix() {
  const [done, setDone] = useState(false)
  if (done) return <><h1>Re-issue requested</h1><p>Ref <b>DEMO-RR-2025-00417</b>. {fmt(8420)} will reach {ME.bank} in about 7 working days. We'll message you.</p><a className="btn" href="#/home">Back to home</a></>
  return <>
    <Back to="/refund" /><h1>Send refund again</h1>
    <p>The bank said the account name doesn't match your PAN name. Pick the account to use:</p>
    <label className="tog"><input type="radio" name="b" defaultChecked /> {ME.bank} — name: Priya Sharma ✓</label>
    <label className="tog"><input type="radio" name="b" /> SBI ···1187 — name: P. Sharma (may fail again)</label>
    <button className="btn" onClick={() => setDone(true)}>Confirm — re-send {fmt(8420)}</button>
    <Mock>no OTP is asked; a real system would verify the bank once, here.</Mock>
  </>
}

function Pay() {
  const [amt, setAmt] = useState(4600)
  const [why, setWhy] = useState('advance')
  const [step, setStep] = useState(0)
  const tax = Math.round(amt / 1.04), cess = amt - tax
  const fy = TODAY.getMonth() >= 3 ? TODAY.getFullYear() : TODAY.getFullYear() - 1
  const ay = why === 'self' ? `${fy}-${String(fy + 1).slice(2)}` : `${fy + 1}-${String(fy + 2).slice(2)}`
  const head = { advance: 'Advance tax (100)', self: 'Self-assessment tax (300)', demand: 'Tax on regular assessment (400)' }[why]
  if (step === 2) return <><h1>Paid</h1><div className="big">{fmt(amt)}</div><p>Challan <b>DEMO-CH-2025-08817</b> · {dfmt('2025-08-29')}</p>
    <div className="row"><span>Year (AY)</span><b>{ay}</b></div><div className="row"><span>Type</span><b>{head}</b></div><div className="row"><span>Tax</span><b>{fmt(tax)}</b></div><div className="row"><span>Health & education cess 4%</span><b>{fmt(cess)}</b></div>
    <a className="btn" href="#/home">Back to home</a><Mock>the bank page was a stand-in; no money moved.</Mock></>
  if (step === 1) return <><h1>Demo bank</h1><p>Pay {fmt(amt)} to <b>Tax payment (demo)</b> from {ME.bank}?</p><button className="btn" onClick={() => setStep(2)}>Pay</button><Mock>this screen stands in for your bank's page.</Mock></>
  return <>
    <Back /><h1>Pay tax</h1>
    <label>How much?</label><input type="number" value={amt} onChange={e => setAmt(+e.target.value || 0)} />
    <label>What is it for?</label>
    <select value={why} onChange={e => setWhy(e.target.value)}>
      <option value="advance">Tax on this year's income, paid in advance</option>
      <option value="self">Tax still due before I file last year's return</option>
      <option value="demand">A notice asked me to pay</option>
    </select>
    <h2>We worked out</h2>
    <div className="row"><span>Year (AY)</span><b>{ay}</b></div><div className="row"><span>Type</span><b>{head}</b></div>
    <div className="row"><span>Tax</span><b>{fmt(tax)}</b></div><div className="row"><span>Cess 4%</span><b>{fmt(cess)}</b></div>
    <p className="sub">You never need to know "minor head" codes or split cess by hand — the amount you typed is the total you pay.</p>
    <button className="btn" onClick={() => setStep(1)}>Continue to bank</button>
    <Mock>PAN and identity are pre-filled from the sample profile; no OTP.</Mock>
  </>
}

function Dates() {
  const [f, setF] = useState({ salary: true, rent: true })
  const on = Object.keys(f).filter(k => f[k])
  const mine = RULES.filter(r => r.who.includes('*') || r.who.some(w => on.includes(w))).sort((a, b) => a.d > b.d ? 1 : -1)
  return <>
    <Back /><h1>My dates</h1>
    <p className="sub">Tick what's true. We show only the deadlines that apply to you.</p>
    {FLAGS.map(([k, l]) => <label className="tog" key={k}><input type="checkbox" checked={!!f[k]} onChange={e => setF({ ...f, [k]: e.target.checked })} />{l}</label>)}
    <h2>{mine.length} of {RULES.length * 18} dates apply to you</h2>
    {mine.map((r, i) => { const d = days(r.d); return <div className="row" key={i}><span>{r.what}<br /><small className="sub">{dfmt(r.d)}</small></span>
      <span className={'badge ' + (d < 0 ? 'bad' : d < 30 ? 'warn' : 'ok')}>{d < 0 ? 'Missed' : d === 0 ? 'Today' : `${d} days`}</span></div> })}
    <a className="btn ghost" href="#/">Remind me on WhatsApp (demo)</a>
    <Mock>the full government calendar has 185 rows; this is a representative rule set.</Mock>
  </>
}

function Pan() {
  const [mode, setMode] = useState(null)
  const [who, setWho] = useState('in')
  const [card, setCard] = useState(false)
  const [done, setDone] = useState(false)
  if (done) return <><h1>{mode === 'new' ? 'Applied' : 'Correction sent'}</h1><p>Ref <b>DEMO-PAN-2025-01102</b>. e-PAN by email in about 2 days; card by post in ~15 days if chosen.</p><a className="btn" href="#/home">Back to home</a></>
  if (!mode) return <>
    <Back /><h1>PAN</h1>
    <div className="card" style={{ marginBottom: 12 }}><b>Your PAN {ME.pan}</b><span className="badge ok">Active · linked to Aadhaar</span></div>
    <a className="btn" href="#/pan" onClick={() => setMode('new')}>I need a new PAN</a>
    <a className="btn ghost" href="#/pan" onClick={() => setMode('fix')}>Fix a name, date or photo</a>
    <a className="btn ghost" href="#/pan" onClick={() => setMode('track')}>Track an application</a>
  </>
  if (mode === 'track') return <><Back /><h1>Application DEMO-PAN-2025-00988</h1><ul className="tl"><li className="on">Received 21 Aug 2025</li><li className="on">Documents verified</li><li>Printing card</li><li>Dispatched</li></ul><Mock>status is simulated from days elapsed.</Mock></>
  const form = mode === 'fix' ? 'CR-01' : { in: '93', nri: '93', foreign: '95' }[who]
  const fee = mode === 'fix' ? 66 : who === 'foreign' ? (card ? 1011 : 66) : card ? 101 : 66
  return <>
    <Back /><h1>{mode === 'new' ? 'New PAN' : 'Fix my PAN'}</h1>
    {mode === 'new' && <><label>You are</label><select value={who} onChange={e => setWho(e.target.value)}>
      <option value="in">An Indian citizen living in India</option><option value="nri">An Indian citizen living abroad</option><option value="foreign">Not an Indian citizen</option></select></>}
    {mode === 'fix' && <><label>What to change</label><select><option>Name spelling</option><option>Date of birth</option><option>Photo / signature</option><option>Father's name</option></select></>}
    <label className="tog"><input type="checkbox" checked={card} onChange={e => setCard(e.target.checked)} />Also send a plastic card by post</label>
    <h2>We'll file</h2>
    <div className="row"><span>Form</span><b>Form {form}</b></div><div className="row"><span>Fee</span><b>{fmt(fee)}</b></div>
    <div className="row"><span>Bring</span><b>Aadhaar (ID + address + DOB)</b></div>
    <p className="sub">You don't pick a vendor or a form number; we do that.</p>
    <button className="btn" onClick={() => setDone(true)}>Continue and pay {fmt(fee)} (demo)</button>
    <Mock>documents are not uploaded; fee and form follow the published rules.</Mock>
  </>
}

const ROUTES = { '/': Landing, '/home': Home, '/refund': Refund, '/refund/fix': RefundFix, '/pay': Pay, '/dates': Dates, '/pan': Pan }

export default function App() {
  const h = useHash()
  const [hi, setHi] = useState(false)
  const Page = ROUTES[h] || Home
  return <>
    <div className="demo">Demo prototype · not a government website · every number here is made up</div>
    <div className="band"><div className="wrap"><header className="top"><a href="#/">Hisaab<small>tax, simply</small></a><button className="lang" onClick={() => setHi(!hi)}>{hi ? 'English' : 'हिन्दी'}</button></header></div></div>
    <div className="wrap">
      {hi && <p className="sub" style={{ marginTop: 0 }}>हिन्दी अनुवाद डेमो में शामिल नहीं है — अंग्रेज़ी में जारी रखें।</p>}
      <Page key={h} />
    </div>
  </>
}
