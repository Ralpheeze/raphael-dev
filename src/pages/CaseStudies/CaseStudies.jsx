import { caseStudies } from "../../data/caseStudies.js";
import "./CaseStudies.css";

function CaseStudies() {
  return (
    <>
      <section className="section cs-hero">
        <div className="container">
          <span className="eyebrow">Case studies</span>
          <h1 className="step4 cs-hero-title">Products I've worked on</h1>
          <p className="cs-hero-lede">
            End-to-end projects showcasing architecture, deployment, and application support.
          </p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container cs-list">
          {caseStudies.map((cs, i) => (
            <article key={cs.id} className="cs-card card">
              <div className="cs-card-main">
                <div className="cs-card-head">
                  <span className="doc-tag">{String(i + 1).padStart(2, "0")} / {String(caseStudies.length).padStart(2, "0")}</span>
                  <span className="chip">{cs.tag}</span>
                </div>
                <h2>{cs.title}</h2>
                <p className="cs-card-meta">{cs.org} &middot; {cs.period} &middot; {cs.role}</p>
                <p className="cs-card-summary">{cs.summary}</p>
                <p className="cs-card-detail">{cs.detail}</p>

                <div className="cs-card-stack">
                  {cs.stack.map((s) => (
                    <span key={s} className="stack-pill">{s}</span>
                  ))}
                </div>
              </div>

              <div className="cs-card-outcomes">
                <p className="cs-card-outcomes-label doc-tag">Outcomes</p>
                <ul>
                  {cs.outcomes.map((o) => (
                    <li key={o}>{o}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

export default CaseStudies;
