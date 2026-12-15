import PageView from './PageView.jsx'
import Scaled from './Scaled.jsx'
import { TEMPLATES } from '../templates.js'
import { FORMATS } from '../model.js'

// Built once so the template gallery doesn't rebuild on every render.
const PREVIEWS = TEMPLATES.map((t) => ({ ...t, project: t.make() }))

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
          <b>Open a saved card</b>
          <small>Pick up a .hobo file you saved before</small>
        </button>
        {resume && (
          <button className="action-card" onClick={onResume}>
            <span className="big">↺</span>
            <b>Continue “{resume.project.title}”</b>
            <small>Last worked on {new Date(resume.at).toLocaleString()}</small>
          </button>
        )}
        <div className="action-card disabled" title="Coming next">
          <span className="big">📰</span>
          <b>Family newsletter</b>
          <small>Coming soon</small>
        </div>
      </section>

      <section>
        <h2>Start a holiday card</h2>
        <p className="sub">Pick a design. You can change every photo, word and color.</p>
        <div className="template-grid">
          {PREVIEWS.map((t) => {
            const f = FORMATS[t.project.format]
            const scale = Math.min(180 / f.page.w, 200 / f.page.h)
            return (
              <button key={t.id} className="template-card" onClick={() => onTemplate(t.id)}>
                <div className="template-thumb">
                  <Scaled w={f.page.w} h={f.page.h} scale={scale} className="paper">
                    <PageView page={t.project.pages[0]} size={f.page} mode="thumb" />
                  </Scaled>
                </div>
                <b>{t.name}</b>
                <small>{f.short}</small>
              </button>
            )
          })}
        </div>
      </section>
    </div>
  )
}
