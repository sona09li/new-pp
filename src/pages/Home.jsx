import React from "react";
import { Link } from "react-router-dom";

const highlights = [
  { number: "01", title: "Find your direction", text: "Explore programs designed around the things you care about." },
  { number: "02", title: "Make it official", text: "Share your details in a few simple steps—no paperwork required." },
  { number: "03", title: "Stay connected", text: "Keep your registration information close whenever you need it." },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <div className="eyebrow"><span className="eyebrow-line" /> YOUR NEXT CHAPTER STARTS HERE</div>
          <h1>Big ideas begin<br />with <span>one step.</span></h1>
          <p className="hero-intro">
            Welcome to the Northstar College student portal. Discover a course that inspires you
            and take the first step toward your future.
          </p>
          <div className="hero-actions">
            <Link className="button button-light" to="/register">Register as a student <span aria-hidden="true">→</span></Link>
            <Link className="button button-outline" to="/courses">Explore courses</Link>
          </div>
          <div className="hero-note"><span className="status-dot" /> Admissions are open for the upcoming semester</div>
        </div>
        <div className="hero-art" aria-label="Abstract illustration of a student reading">
          <div className="art-sun" />
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-figure"><span className="figure-head" /><span className="figure-body" /><span className="figure-book" /></div>
          <div className="art-caption"><span>LEARN WITH PURPOSE</span><strong>Make room<br />for what's next.</strong></div>
          <div className="art-stamp">N<span>✳</span></div>
        </div>
      </section>

      <section className="welcome-section content-width">
        <div className="section-heading">
          <span className="eyebrow dark-eyebrow">A PORTAL THAT MOVES WITH YOU</span>
          <h2>Your college journey,<br />all in one place.</h2>
        </div>
        <div className="welcome-copy">
          <p>From choosing your course to checking your student details, this is your simple starting point at Northstar. Take your time, explore what feels right, and let’s get you on your way.</p>
          <Link className="text-link" to="/register">Start your registration <span aria-hidden="true">↗</span></Link>
        </div>
      </section>

      <section className="steps-section">
        <div className="content-width">
          <div className="steps-topline">
            <span className="eyebrow dark-eyebrow">A CLEAR PATH FORWARD</span>
            <span className="steps-count">01 — 03</span>
          </div>
          <div className="steps-grid">
            {highlights.map((item) => (
              <article className="step-card" key={item.number}>
                <span className="step-number">{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="home-cta content-width">
        <div><span className="eyebrow dark-eyebrow">READY WHEN YOU ARE</span><h2>Let's make it happen.</h2></div>
        <Link className="button button-primary" to="/register">Begin registration <span aria-hidden="true">→</span></Link>
      </section>
    </>
  );
}
