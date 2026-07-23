import { useState } from "react";
import "./Contact.css";

const channels = [
  { label: "Email", value: "raphaelify14@gmail.com", href: "mailto:raphaelify14@gmail.com" },
  { label: "Phone", value: "+234 902 047 4648", href: "tel:+2349020474648" },
  { label: "LinkedIn", value: "linkedin.com/in/raphael-eze-242006364", href: "https://linkedin.com/in/raphael-eze-242006364" },
  { label: "Location", value: "Enugu, Nigeria (GMT+1)", href: null },
];

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section className="section contact">
      <div className="container contact-grid">
        <div className="contact-copy">
          <span className="eyebrow">Contact</span>
          <h1 className="step4">Let's talk about the role</h1>
          <p className="contact-lede">
            Open to remote and on-site opportunities across frontend engineering, systems &amp;
            application support, and product-adjacent roles. I keep a few role-specific resumes, so 
            tell me what you're hiring for and I'll send the right one.
          </p>

          <ul className="contact-channels">
            {channels.map((c) => (
              <li key={c.label}>
                <span className="doc-tag">{c.label}</span>
                {c.href ? (
                  <a href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                    {c.value}
                  </a>
                ) : (
                  <span>{c.value}</span>
                )}
              </li>
            ))}
          </ul>
        </div>

        <form className="contact-form card" onSubmit={handleSubmit}>
          {sent ? (
            <div className="contact-success">
              <p className="doc-tag">Message received</p>
              <h2>Thanks — I'll get back to you shortly.</h2>
              <p>In the meantime, feel free to reach out directly at raphaelify14@gmail.com.</p>
            </div>
          ) : (
            <>
              <div className="form-row">
                <label htmlFor="name">Full name</label>
                <input id="name" name="name" type="text" required value={form.name} onChange={handleChange} placeholder="Your name" />
              </div>
              <div className="form-row">
                <label htmlFor="email">Email address</label>
                <input id="email" name="email" type="email" required value={form.email} onChange={handleChange} placeholder="you@company.com" />
              </div>
              <div className="form-row">
                <label htmlFor="subject">Subject</label>
                <input id="subject" name="subject" type="text" required value={form.subject} onChange={handleChange} placeholder="Role you're hiring for" />
              </div>
              <div className="form-row">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" required rows={5} value={form.message} onChange={handleChange} placeholder="Tell me a bit about the role and team." />
              </div>
              <button type="submit" className="btn btn-primary contact-submit">Send message</button>
            </>
          )}
        </form>
      </div>
    </section>
  );
}

export default Contact;
