import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="navbar-mark footer-mark">RE</span>
          <div>
            <p className="footer-name">Raphael Ifeanyichukwu Eze</p>
            <p className="footer-tag">Frontend Software Engineer · Systems &amp; Application Support</p>
          </div>
        </div>

        <nav className="footer-links">
          <Link to="/experience">Experience</Link>
          <Link to="/case-studies">Case Studies</Link>
          <Link to="/documentation">Documentation</Link>
          <Link to="/contact">Contact</Link>
        </nav>

        <div className="footer-contact">
          <a href="mailto:raphaelify14@gmail.com">raphaelify14@gmail.com</a>
          <a href="tel:+2349020474648">+234 902 047 4648</a>
          <a href="https://linkedin.com/in/raphael-eze-242006364" target="_blank" rel="noreferrer">
            linkedin.com/in/raphael-eze-242006364
          </a>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© {year} Raphael Eze. All rights reserved.</p>
        <p className="footer-location doc-tag">Enugu, Nigeria · GMT+1</p>
      </div>
    </footer>
  );
}

export default Footer;
