// The family mailing list, and the email that tells them about a new issue.
// HoboPress never sends anything: it opens a filled-in Gmail message, and a
// person presses Send. So there is no email password to keep here.
const FROM = 'hello@hobochocolate.com'
// Gmail may refuse a longer address bar than this, or drop the end of it.
const MAX_LINK = 6000

// Pulls the addresses out of anything pasted in: one per line, commas,
// "Name <a@b.com>", or a copied web page.
function readAddresses(text) {
  const found = String(text || '').match(/[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/g) || []
  const seen = new Map()
  for (const a of found) {
    const clean = a.replace(/^['.]+/, '')
    if (!seen.has(clean.toLowerCase())) seen.set(clean.toLowerCase(), clean)
  }
  return [...seen.values()]
}

// Everyone goes in Bcc, so nobody sees anyone else's address.
function gmailLink({ people, subject, message }) {
  const link = (bcc) => {
    const q = [['view', 'cm'], ['fs', '1'], ['to', FROM], ...(bcc ? [['bcc', bcc]] : []), ['su', subject], ['body', message]]
    return 'https://mail.google.com/mail/?' + q.map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join('&')
  }
  const full = link(people.join(','))
  if (full.length <= MAX_LINK) return { url: full, pasteBcc: false }
  const short = link('')
  if (short.length > MAX_LINK) throw new Error('The message is too long. Make it shorter and try again.')
  return { url: short, pasteBcc: true }
}

module.exports = { FROM, MAX_LINK, readAddresses, gmailLink }
