import { Link } from "react-router-dom";
import { categories, getReportsByCategory } from "../../data/reports.js";
import "./Documentation.css";

function Documentation() {
  return (
    <>
      <section className="section doc-hero">
        <div className="container">
          <span className="eyebrow">Documentation library</span>
          <h1 className="step4 doc-hero-title">Written from the actual incidents</h1>
          <p className="doc-hero-lede">
            A curated set of the reports and SOPs I've written on the job with real symptoms, real
            root-cause analysis, real resolutions. 
          </p>
        </div>
      </section>

      {categories.map((cat) => (
        <section className="section section--tight doc-category" key={cat.slug} id={cat.slug}>
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">{cat.label}</span>
              <p>{cat.description}</p>
            </div>

            <div className="doc-grid">
              {getReportsByCategory(cat.slug).map((r) => (
                <Link to={`/documentation/${r.slug}`} key={r.slug} className="doc-card card">
                  <div className="doc-card-top">
                    <span className="doc-tag">{r.docId}</span>
                    <span className="chip">{r.status}</span>
                  </div>
                  <h3>{r.title}</h3>
                  <p className="doc-card-type">{r.type} &middot; {r.date}</p>
                  <p className="doc-card-summary">{r.summary}</p>
                  <span className="btn-ghost">Read report →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ))}
    </>
  );
}

export default Documentation;
