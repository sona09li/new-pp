import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <Link className="footer-brand" to="/">Northstar College</Link>
        <p>Curious minds. Brighter futures.</p>
        <span>© {new Date().getFullYear()} Northstar College</span>
      </div>
    </footer>
  );
}
