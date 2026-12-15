import PageView from './PageView.jsx'
import Scaled from './Scaled.jsx'
import { NEWSLETTER_TEMPLATES, TEMPLATES } from '../templates.js'
import { FORMATS } from '../model.js'

// Built once so the template gallery doesn't rebuild on every render.
const PREVIEWS = TEMPLATES.map((t) => ({ ...t, project: t.make() }))
const NEWS_PREVIEWS = NEWSLETTER_TEMPLATES.map((t) => ({ ...t, project: t.make() }))

function TemplateCard({ t, onClick, note }) {
  const f = FORMATS[t.project.format]
  const scale = Math.min(180 / f.page.w, 200 / f.page.h)
  return (
    <button className="template-card" onClick={onClick}>
      <div className="template-thumb">
        <Scaled w={f.page.w} h={f.page.h} scale={scale} className="paper">
          <PageView page={t.project.pages[0]} size={f.page} mode="thumb" />
        </Scaled>
      </div>
      <b>{t.name}</b>
      <small>{note}</small>
    </button>
  )
}

export default function Home({ onTemplate, onOpen, resume, onResume }) {
  return (
    <div className="home">
      <header className="home-hero">
        <div className="logo">
          <img src="./favicon.svg" alt="" width="44" height="44" />
          <h1>HoboPress</h1>
        </div>
        <p>Make holiday cards and family newsletters at home, then print them yourself.</p>
      </header>

      <section className="home-actions">
        <button className="action-card" onClick={onOpen}>
          <span className="big">📂</span>
          <b>Open a saved project</b>
          <small>Pick up a .hobo file you saved before</small>
        </button>
        {resume && (
          <button className="action-card" onClick={onResume}>
            <span className="big">↺</span>
            <b>Continue “{resume.project.title}”</b>
            <small>Last worked on {new Date(resume.at).toLocaleString()}</small>
          </button>
        )}
        <button className="action-card" onClick={() => onTemplate('nl-blank')}>
          <span className="big">📰</span>
          <b>New newsletter</b>
          <small>Start a blank letter-size page, or pick a design below</small>
        </button>
      </section>

      <section>
        <h2>Start a holiday card</h2>
        <p className="sub">Pick a design. You can change every photo, word and color.</p>
        <div className="template-grid">
          {PREVIEWS.map((t) => (
            <TemplateCard key={t.id} t={t} note={FORMATS[t.project.format].short} onClick={() => onTemplate(t.id)} />
          ))}
        </div>
      </section>

      <section id="newsletters" className="home-section">
        <h2>Start a family newsletter</h2>
        <p className="sub">Letter-size pages for photos and family news. Add as many pages as you like, then print or save a PDF.</p>
        <div className="template-grid">
          {NEWS_PREVIEWS.map((t) => (
            <TemplateCard key={t.id} t={t} note={`Newsletter, ${t.note}`} onClick={() => onTemplate(t.id)} />
          ))}
        </div>
      </section>
    </div>
  )
}
