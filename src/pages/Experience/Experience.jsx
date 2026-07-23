import { roles, skillGroups, education } from "../../data/experience.js";
import "./Experience.css";

function Experience() {
  return (
    <>
      <section className="section exp-hero">
        <div className="container">
          <span className="eyebrow">Experience &amp; skills</span>
          <h1 className="step4 exp-hero-title">Four years, one connected thread</h1>
          <p className="exp-hero-lede">
            Frontend engineering is the constant but the roles below moved between building
            product, supporting it in production, researching the business behind it, and
            teaching other people how to do the same.
          </p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="timeline">
            {roles.map((r, i) => (
              <article key={r.id} className="timeline-item">
                <div className="timeline-marker">
                  <span className="timeline-dot" />
                  {i !== roles.length - 1 && <span className="timeline-line" />}
                </div>
                <div className="timeline-content card">
                  <div className="timeline-content-head">
                    <span className="chip">{r.tag}</span>
                    <span className="doc-tag">{r.period}</span>
                  </div>
                  <h2>{r.title}</h2>
                  <p className="timeline-org">{r.org} &middot; {r.location}</p>
                  <p className="timeline-summary">{r.summary}</p>
                  <ul className="timeline-bullets">
                    {r.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                  <div className="timeline-stack">
                    {r.stack.map((s) => (
                      <span key={s} className="stack-pill">{s}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight skills-section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Capabilities</span>
            <h2 className="step3">Skills, by what they're for</h2>
            <p>Grouped by capability rather than self-rated percentages; what I can actually do with each of these.</p>
          </div>

          <div className="skills-grid">
            {skillGroups.map((g) => (
              <div key={g.label} className="skill-group card">
                <h3>{g.label}</h3>
                <ul className="skill-list">
                  {g.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight education-section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Education</span>
            <h2 className="step3">Background</h2>
          </div>
          <div className="education-grid">
            {education.map((e) => (
              <div key={e.title} className="education-item card">
                <p className="education-period doc-tag">{e.period}</p>
                <h3>{e.title}</h3>
                <p className="education-org">{e.org}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Experience;
