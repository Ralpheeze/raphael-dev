import {  useState } from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/experience", label: "Experience" },
  { to: "/case-studies", label: "Case Studies" },
  { to: "/documentation", label: "Documentation" },
  { to: "/contact", label: "Get in Touch" },
];

function Navbar() {
  const [open, setOpen] = useState(false);

  // useEffect(() => {
  //   setOpen(false);
  // }, []);

  return (
    <header className="navbar">
      <div className="navbar-inner container">
        <NavLink to="/" className="navbar-brand" onClick={() => setOpen(false)}>
          <span className="navbar-mark">RE</span>
          <span className="navbar-brand-text">
            Raphael Eze
            <span className="navbar-brand-sub">Frontend Engineer · Systems Support</span>
          </span>
        </NavLink>

        <nav className={`navbar-links ${open ? "is-open" : ""}`}>
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) => "navbar-link" + (isActive ? " is-active" : "")}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* <a href="mailto:raphaelify14@gmail.com" className="btn btn-outline navbar-cta">
          Get in touch
        </a> */}

        <button
          className={`navbar-toggle ${open ? "is-open" : ""}`}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}

export default Navbar;
