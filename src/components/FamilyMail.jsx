import { useEffect, useState } from 'react'
import { desktop } from '../storage.js'

const firstMessage = (issue) => `Hi everyone,

There is a new family newsletter: ${issue.title}.${issue.body ? `\n\n${issue.body}` : ''}

Read it here:
${issue.url}

When it asks you to sign in, use the email address this came to.`

// Fills in an email about an issue, addressed to the whole family list.
// It opens in Gmail; nothing is sent until Send is pressed there.
export default function FamilyMail({ issue, onBack }) {
  const api = desktop()
  const [people, setPeople] = useState(null) // saved list
  const [draft, setDraft] = useState(null) // text while changing the list
  const [subject, setSubject] = useState(`Family newsletter: ${issue.title}`)
  const [message, setMessage] = useState(firstMessage(issue))
  const [note, setNote] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    api.familyList().then((r) => {
      if (r?.error) return setError(r.error)
      setPeople(r.people)
      if (!r.people.length) setDraft('')
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const run = async (fn) => {
    setError('')
    setNote('')
    const r = await fn()
    if (r?.error) {
      setError(r.error)
      return null
    }
    return r
  }

  const saveList = async () => {
    const r = await run(() => api.familySave({ text: draft }))
    if (!r) return
    setPeople(r.people)
    setDraft(null)
  }

  const open = async () => {
    const r = await run(() => api.familyEmail({ subject: subject.trim(), message }))
    if (!r) return
    setNote(
      r.pasteBcc
        ? 'Your list is too long to fill in, so it has been copied. In Gmail, click Bcc and paste it there, not in To.'
        : 'Gmail is opening in your web browser. Check the From line, then press Send there.',
    )
  }

  const count = people?.length || 0
  return (
    <div className="publish-body family-mail">
      <div className="publish-checks">
        <b>Who gets it</b>
        {draft === null ? (
          <>
            <p className="family-people">{people === null ? 'Loading…' : people.join(', ')}</p>
            <div className="publish-links">
              <button className="btn small" disabled={people === null} onClick={() => setDraft(people.join('\n'))}>Change the list</button>
            </div>
          </>
        ) : (
          <>
            <label className="sub" htmlFor="fam-list">Paste the email addresses. One on each line, or separated by commas. The list stays on this computer.</label>
            <textarea id="fam-list" rows={6} value={draft} onChange={(e) => setDraft(e.target.value)} />
            <div className="publish-links">
              <button className="btn small primary" disabled={!draft.trim() && !count} onClick={saveList}>Save the list</button>
              {count > 0 && <button className="btn small" onClick={() => setDraft(null)}>Cancel</button>}
            </div>
          </>
        )}
      </div>
      <div className="field">
        <label htmlFor="fam-subject">Subject</label>
        <input id="fam-subject" type="text" value={subject} onChange={(e) => setSubject(e.target.value)} />
      </div>
      <div className="field">
        <label htmlFor="fam-message">Message</label>
        <textarea id="fam-message" rows={11} value={message} onChange={(e) => setMessage(e.target.value)} />
      </div>
      <p className="sub">Everyone goes in Bcc, so nobody sees anyone else&apos;s address.</p>
      {error && <div className="warn" role="alert">{error}</div>}
      <div className="publish-actions">
        <span className="sub" role="status">{note || (count && draft === null ? `${count} ${count === 1 ? 'person' : 'people'}. Nothing is sent until you press Send in Gmail.` : 'Save your list first.')}</span>
        <button className="btn" onClick={onBack}>Back</button>
        <button className="btn primary" disabled={!count || draft !== null || !subject.trim() || !message.trim()} onClick={open}>✉ Open in Gmail</button>
      </div>
    </div>
  )
}
