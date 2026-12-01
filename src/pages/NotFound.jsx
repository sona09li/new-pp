import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="not-found content-width">
      <span className="eyebrow dark-eyebrow">A LITTLE OFF COURSE</span>
      <p className="error-number">404</p>
      <h1>This page isn't<br />in our syllabus.</h1>
      <p>The page you’re looking for may have moved or doesn’t exist. Let’s get you back on track.</p>
      <Link className="button button-primary" to="/">Back to home <span aria-hidden="true">→</span></Link>
    </section>
  );
}
