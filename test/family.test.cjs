const test = require('node:test')
const assert = require('node:assert/strict')
const { readAddresses, gmailLink, FROM } = require('../electron/family.cjs')

test('finds addresses however they are pasted, once each', () => {
  assert.deepEqual(readAddresses('a@x.com, B <b.c+d@mail.y.org>;\n"A@X.com"\tnot-an-address @z.com e@f'), ['a@x.com', 'b.c+d@mail.y.org'])
  assert.deepEqual(readAddresses(''), [])
  assert.deepEqual(readAddresses(null), [])
})

test('puts everyone in Bcc and only his own address in To', () => {
  const { url, pasteBcc } = gmailLink({ people: ['a@x.com', 'b+c@y.org'], subject: 'Mom & "co" #1', message: 'Hi\n\nhttps://e.com/a?b=1&c=2' })
  const q = new URL(url).searchParams
  assert.equal(new URL(url).host, 'mail.google.com')
  assert.equal(pasteBcc, false)
  assert.equal(q.get('to'), FROM)
  assert.equal(q.get('bcc'), 'a@x.com,b+c@y.org')
  assert.equal(q.get('su'), 'Mom & "co" #1')
  assert.equal(q.get('body'), 'Hi\n\nhttps://e.com/a?b=1&c=2')
})

test('a very long list is left out, never cut short', () => {
  const people = Array.from({ length: 400 }, (_, i) => `person${i}@example.com`)
  const { url, pasteBcc } = gmailLink({ people, subject: 's', message: 'm' })
  assert.equal(pasteBcc, true)
  assert.equal(new URL(url).searchParams.has('bcc'), false)
  assert.throws(() => gmailLink({ people, subject: 's', message: 'x'.repeat(9000) }), /too long/)
})
