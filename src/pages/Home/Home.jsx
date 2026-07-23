import { Link } from "react-router-dom";
import { roles } from "../../data/experience.js";
import { caseStudies } from "../../data/caseStudies.js";
import { reports } from "../../data/reports.js";
import "./Home.css";

const stats = [
  { value: "4+", label: "Years across engineering & support" },
  { value: "3", label: "Organizations supported in production" },
  { value: "18", label: "Technical reports & SOPs authored" },
  { value: "7", label: "Applications built or supported" },
];

const pillars = [
  {
    id: "01",
    title: "Build",
    body: "Frontend engineering with React, Next.js, and TypeScript from customer-facing booking flows to internal dashboards.",
  },
  {
    id: "02",
    title: "Operate",
    body: "Keep production systems running through deployment validation, incident response, and root cause analysis when things break.",
  },
  {
    id: "03",
    title: "Improve",
    body: "Read business workflows, not just code by analyzing operational processes and translating findings into decisions.",
  },
  {
    id: "04",
    title: "Document",
    body: "Every incident and deployment becomes a written record through SOPs, implementation reports, and playbooks other people can follow.",
  },
];

function Home() {
  const featuredReports = reports.slice(0, 3);

  return (
    <>
      <section className="hero section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">Frontend Engineer &amp; Systems Support</span>
            <h1 className="hero-title">
              I build software, keep it running, and write down how.
            </h1>
            <p className="hero-lede">
              I'm Raphael Eze, a frontend software engineer with four years of experience that spans
              product engineering, production application support, endpoint &amp; systems troubleshooting,
              and business workflow analysis. This site is the fuller picture behind my resume: real
              case studies and the actual technical documentation I've written along the way.
            </p>
            <div className="hero-actions">
              <Link to="/case-studies" className="btn btn-primary">View case studies</Link>
              <Link to="/documentation" className="btn btn-outline">Read the documentation</Link>
            </div>
          </div>

          <div className="hero-panel card">
            <p className="hero-panel-label doc-tag">Currently</p>
            <p className="hero-panel-role">Senior Frontend Engineer &amp; Product Manager</p>
            <p className="hero-panel-org">HavenHive Technologies — Remote</p>
            <hr className="divider" />
            <ul className="hero-panel-list">
              <li><span>Stack</span>React · Next.js · TypeScript</li>
              <li><span>Focus</span>Booking platform + application support</li>
              <li><span>Based in</span>Enugu, Nigeria (GMT+1)</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="stats-strip">
        <div className="container stats-grid">
          {stats.map((s) => (
            <div key={s.label} className="stat">
              <p className="stat-value">{s.value}</p>
              <p className="stat-label">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">How I work</span>
            <h2 className="step3">Four things, one throughline</h2>
            <p>Most engineers stop at "build." The systems and support side of my work is what happens after ship day.</p>
          </div>

          <div className="pillars-grid">
            {pillars.map((p) => (
              <div key={p.id} className="pillar card">
                <span className="pillar-index doc-tag">{p.id}</span>
                <h3 className="pillar-title">{p.title}</h3>
                <p className="pillar-body">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight home-experience">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Experience</span>
            <h2 className="step3">Where this was built</h2>
          </div>

          <div className="experience-strip">
            {roles.map((r) => (
              <div key={r.id} className="experience-strip-item card">
                <span className="chip">{r.tag}</span>
                <h3>{r.title}</h3>
                <p className="experience-strip-org">{r.org} &middot; {r.period}</p>
                <p className="experience-strip-summary">{r.summary}</p>
              </div>
            ))}
          </div>

          <Link to="/experience" className="btn-ghost home-more-link">See full experience &amp; skills →</Link>
        </div>
      </section>

      <section className="section section--tight home-case-studies">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Featured work</span>
            <h2 className="step3">Case studies</h2>
            <p>Real products, real outcomes and not just a list of technologies.</p>
          </div>

          <div className="home-cs-grid">
            {caseStudies.slice(0, 2).map((cs) => (
              <Link to="/case-studies" key={cs.id} className="home-cs-card card">
                <span className="chip">{cs.tag}</span>
                <h3>{cs.title}</h3>
                <p className="home-cs-role">{cs.role}</p>
                <p className="home-cs-summary">{cs.summary}</p>
                <span className="btn-ghost">View case study →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight home-docs">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Evidence, not adjectives</span>
            <h2 className="step3">From the documentation library</h2>
            <p>Incident reports and SOPs written from real troubleshooting sessions.</p>
          </div>

          <div className="home-docs-grid">
            {featuredReports.map((r) => (
              <Link to={`/documentation/${r.slug}`} key={r.slug} className="home-doc-card card">
                <span className="doc-tag">{r.docId}</span>
                <h3>{r.title}</h3>
                <p>{r.summary.slice(0, 128)}…</p>
              </Link>
            ))}
          </div>

          <Link to="/documentation" className="btn-ghost home-more-link">Browse the full documentation library →</Link>
        </div>
      </section>

      <section className="section home-cta">
        <div className="container home-cta-inner card">
          <div>
            <h2 className="step3">Have a role in mind?</h2>
            <p>I keep role-specific resumes for frontend engineering, IT/systems support, and product-adjacent roles. I'd happy to send the one that fits.</p>
          </div>
          <Link to="/contact" className="btn btn-primary">Get in touch</Link>
        </div>
      </section>
    </>
  );
}

export default Home;
