import { Link, useParams, Navigate } from "react-router-dom";
import { getReportBySlug, categories, reports } from "../../data/reports.js";
import "./ReportDetail.css";

function ReportDetail() {
  const { slug } = useParams();
  const report = getReportBySlug(slug);

  if (!report) return <Navigate to="/documentation" replace />;

  const category = categories.find((c) => c.slug === report.category);
  const currentIndex = reports.findIndex((r) => r.slug === slug);
  const next = reports[(currentIndex + 1) % reports.length];

  return (
    <article className="section report">
      <div className="container report-container">
        <Link to="/documentation" className="btn-ghost report-back">← Documentation library</Link>

        <header className="report-header card">
          <div className="report-header-top">
            <span className="doc-tag">{report.docId}</span>
            <span className="chip">{report.status}</span>
          </div>
          <p className="eyebrow report-category">{category?.label}</p>
          <h1>{report.title}</h1>
          <p className="report-type">{report.type}</p>

          <div className="report-meta-grid">
            <div><span>Date</span>{report.date}</div>
            <div><span>Priority</span>{report.priority}</div>
            <div><span>Category</span>{category?.label}</div>
          </div>
        </header>

        <section className="report-block">
          <h2>Executive summary</h2>
          <p>{report.summary}</p>
        </section>

        {report.symptoms?.length > 0 && (
          <section className="report-block">
            <h2>Symptoms observed</h2>
            <ul className="report-list">
              {report.symptoms.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </section>
        )}

        <section className="report-block">
          <h2>What I did</h2>
          <ol className="report-steps">
            {report.steps.map((s, i) => (
              <li key={s.title}>
                <span className="report-step-index">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <p className="report-step-title">{s.title}</p>
                  <p className="report-step-detail">{s.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <div className="report-two-col">
          <section className="report-block card report-block-shaded">
            <h2>Root cause</h2>
            <p>{report.rootCause}</p>
          </section>
          <section className="report-block card report-block-shaded">
            <h2>Business outcome</h2>
            <p>{report.outcome}</p>
          </section>
        </div>

        <section className="report-block">
          <h2>Tools &amp; technologies</h2>
          <div className="report-tools">
            {report.tools.map((t) => (
              <span key={t} className="stack-pill">{t}</span>
            ))}
          </div>
        </section>

        <footer className="report-footer">
          <Link to="/documentation" className="btn btn-outline">Back to library</Link>
          <Link to={`/documentation/${next.slug}`} className="btn btn-primary">
            Next report: {next.title} →
          </Link>
        </footer>
      </div>
    </article>
  );
}

export default ReportDetail;
