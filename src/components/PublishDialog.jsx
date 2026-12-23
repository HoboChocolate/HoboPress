import { useEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import { Sheet, layoutSheets } from './PrintPreview.jsx'
import { FORMATS } from '../model.js'
import { desktop } from '../storage.js'
import FamilyMail from './FamilyMail.jsx'
import { exportNewsletter } from '../webExport.js'

const today = () => {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}
const longDate = (iso) => {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
}
const MARK = { ok: '✓', bad: '✕', unknown: '?' }

// Puts a newsletter on the family website: fill in, preview, then publish.
export default function PublishDialog({ project, last, onClose, onPublished }) {
  const api = desktop()
  const [again, setAgain] = useState(last ? '' : 'new') // 'update' | 'new' | '' (not picked yet)
  const [title, setTitle] = useState(project.title)
  const [date, setDate] = useState(today())
  const [body, setBody] = useState('')
  const [withPdf, setWithPdf] = useState(true)
  const [status, setStatus] = useState(null) // { site, checks }
  const [ready, setReady] = useState(null) // the previewed version
  const [busy, setBusy] = useState('')
  const [error, setError] = useState('')
  const [done, setDone] = useState(null)
  const [mailing, setMailing] = useState(null) // the issue to email about

  const ps = FORMATS[project.format].page
  const sheets = useMemo(() => layoutSheets(project, 'letterPage'), [project])
  const empty = project.pages.flatMap((p) => p.elements).filter((e) => e.type === 'image' && !e.src).length

  // Runs one step, showing a plain message if it goes wrong.
  const step = async (label, fn) => {
    setBusy(label)
    setError('')
    try {
      const res = await fn()
      if (res?.error) throw new Error(res.error)
      return res
    } catch (err) {
      setError(err.message)
      return null
    } finally {
      setBusy('')
    }
  }

  const check = async () => {
    const s = await step('Checking the website…', () => api.publishStatus())
    if (s) setStatus(s)
  }
  useEffect(() => {
    check()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && !busy && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [busy, onClose])

  // Any change means the preview is out of date.
  const edit = (fn) => (v) => {
    fn(v)
    setReady(null)
  }

  const pickAgain = (how) => {
    setAgain(how)
    setReady(null)
    setTitle(how === 'update' ? last.title : project.title)
    setDate(how === 'update' ? last.date : today())
    setBody(how === 'update' ? last.body : '')
  }

  const preview = async () => {
    const name = title.trim()
    const res = await step('Building the preview…', async () => {
      await document.fonts.ready
      const out = await exportNewsletter(project, { title: name, dateLabel: longDate(date) })
      return api.publishPreview({ ...out, withPdf, date, title: name, folder: again === 'update' ? last.folder : undefined })
    })
    if (res) setReady({ ...res, title: name, date, body: body.trim() })
  }

  const publish = async () => {
    const { folder, title: t, date: d, body: b } = ready
    const res = await step('Publishing…', async () => {
      const r = await api.publishGo({ folder, date: d, title: t, body: b })
      if (!r?.error || r.saved) onPublished({ folder, title: t, date: d, body: b })
      return r
    })
    if (!res) return
    setDone(res)
  }

  const chooseSite = async () => {
    const res = await step('', () => api.publishChooseSite())
    if (res) check()
  }

  const safe = status?.site && status.checks.every((c) => c.state === 'ok')
  const canPreview = !busy && again && title.trim() && date

  return (
    <>
      <div className="modal-backdrop">
        <div className="modal publish-modal" role="dialog" aria-label="Publish to the family site">
          <header className="modal-head">
            <h2>{mailing ? 'Tell the family' : done ? 'Published!' : 'Publish to the family site'}</h2>
            <button className="btn ghost" onClick={onClose} disabled={!!busy} aria-label="Close">✕</button>
          </header>
          {mailing ? (
            <FamilyMail issue={mailing} onBack={() => setMailing(null)} />
          ) : done ? (
            <div className="publish-body">
              <p><b>{ready.title}</b> {done.isUpdate ? 'has been updated' : 'is on its way'}. The website usually takes a minute or two to show it.</p>
              <p className="sub">Save this newsletter too. HoboPress will then remember it is this issue, so publishing again updates it instead of posting a second one.</p>
              <p className="sub">Open the family news and check the page before you email everyone.</p>
              <div className="publish-actions">
                <button className="btn" onClick={() => api.publishOpenSite()}>Open family news</button>
                <button className="btn" onClick={() => setMailing({ title: ready.title, body: ready.body, url: done.url })}>✉ Tell the family</button>
                <button className="btn primary" onClick={onClose}>Done</button>
              </div>
            </div>
          ) : (
            <div className="publish-body">
              {last && (
                <fieldset className="publish-again">
                  <legend>This newsletter was published before, as “{last.title}”</legend>
                  <label className="check-row"><input type="radio" name="again" checked={again === 'update'} onChange={() => pickAgain('update')} /> Update that issue</label>
                  <label className="check-row"><input type="radio" name="again" checked={again === 'new'} onChange={() => pickAgain('new')} /> Post it as a new issue, and keep the old one</label>
                  <button className="btn small" disabled={!!busy} onClick={() => setMailing({ title: last.title, body: last.body, url: `https://hobochocolate.com/family/newsletters/${last.folder}/newsletter.html` })}>✉ Tell the family about it</button>
                </fieldset>
              )}
              <div className="field">
                <label htmlFor="pub-title">Title</label>
                <input id="pub-title" type="text" value={title} onChange={(e) => edit(setTitle)(e.target.value)} />
              </div>
              <div className="field">
                <label htmlFor="pub-date">Date</label>
                <input id="pub-date" type="date" value={date} onChange={(e) => edit(setDate)(e.target.value)} />
              </div>
              <div className="field">
                <label htmlFor="pub-body">A few words for the news page</label>
                <textarea id="pub-body" rows={3} value={body} placeholder="What's in this issue?" onChange={(e) => edit(setBody)(e.target.value)} />
              </div>
              <label className="check-row">
                <input type="checkbox" checked={withPdf} onChange={(e) => edit(setWithPdf)(e.target.checked)} /> Include a PDF for printing
              </label>

              <div className="publish-checks">
                <b>Who can see it</b>
                {!status && <p className="sub">Checking…</p>}
                {status && !status.site && <p className="check bad"><span>✕</span> HoboPress could not find your website folder.</p>}
                {status?.checks.map((c) => (
                  <p key={c.id} className={`check ${c.state}`}><span>{MARK[c.state]}</span> {c.text}</p>
                ))}
                {status?.site && <p className="sub">Website folder: {status.site}</p>}
                <div className="publish-links">
                  <button className="btn small" disabled={!!busy} onClick={chooseSite}>{status?.site ? 'Change folder' : 'Choose folder'}</button>
                  <button className="btn small" disabled={!!busy} onClick={check}>Check again</button>
                </div>
              </div>

              {empty > 0 && <div className="warn">{empty === 1 ? '1 photo frame is' : `${empty} photo frames are`} still empty and will be left blank.</div>}
              {error && <div className="warn" role="alert">{error}</div>}

              <div className="publish-actions">
                <span className="sub" role="status">{busy || (ready ? `Preview ready, ${(ready.bytes / 1048576).toFixed(1)} MB. Nothing is online yet.` : again ? 'Preview it first, then publish.' : 'Pick one of the choices at the top.')}</span>
                <button className="btn" disabled={!canPreview} onClick={preview}>👁 Preview</button>
                <button className="btn primary" disabled={!ready || !safe || !!busy} onClick={publish}>🌐 Publish now</button>
              </div>
            </div>
          )}
        </div>
      </div>
      {createPortal(
        <div className="print-root">
          <style>{`@page { size: ${ps.w / 96}in ${ps.h / 96}in; margin: 0; }`}</style>
          {sheets.map((s, i) => (
            <Sheet key={i} sheet={s} ps={ps} />
          ))}
        </div>,
        document.body,
      )}
    </>
  )
}
