import React, { useEffect, useState } from "react";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [apiStatus, setApiStatus] = useState("Checking backend connection...");

  useEffect(() => {
    let active = true;

    fetch("/api/status")
      .then((response) => {
        if (!response.ok) {
          throw new Error("The API returned an unsuccessful response.");
        }
        return response.json();
      })
      .then((data) => {
        if (active) {
          setApiStatus(data.message);
        }
      })
      .catch(() => {
        if (active) {
          setApiStatus("Backend unavailable. Start it with npm run dev:backend.");
        }
      });

    return () => {
      active = false;
    };
  }, []);

  function handleSubmit(event) {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
  }

  return (
    <section className="inner-page content-width contact-page">
      <div className="page-intro">
        <span className="eyebrow dark-eyebrow">WE’RE HAPPY TO HELP</span>
        <h1>Let's talk.</h1>
        <p>Questions about a course or getting started? Send a note and our friendly team will point you in the right direction.</p>
      </div>
      <div className="contact-layout">
        <div className="contact-details">
          <a className="contact-item" href="mailto:hello@northstarcollege.edu">
            <span className="contact-item-icon" aria-hidden="true">@</span>
            <span><small>WRITE TO US</small><strong>hello@northstarcollege.edu</strong></span>
            <span className="contact-arrow" aria-hidden="true">↗</span>
          </a>
          <a className="contact-item" href="tel:+15550142000">
            <span className="contact-item-icon" aria-hidden="true">↗</span>
            <span><small>GIVE US A CALL</small><strong>+1 (555) 014-2000</strong></span>
            <span className="contact-arrow" aria-hidden="true">↗</span>
          </a>
          <div className="contact-hours"><span className="status-dot" /> Student support is here Monday–Friday, 9am–5pm</div>
          <p className="contact-api-status" role="status">{apiStatus}</p>
        </div>
        <form className="portal-form contact-form" onSubmit={handleSubmit}>
          <h2>Send us a message</h2>
          <label className="field"><span>Your name <b>*</b></span><input name="name" autoComplete="name" placeholder="Your name" required maxLength={100} /></label>
          <label className="field"><span>Email address <b>*</b></span><input name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} /></label>
          <label className="field"><span>What can we help with? <b>*</b></span><textarea name="message" rows="4" placeholder="Write your message..." required maxLength={1000} /></label>
          <button className="button button-primary" type="submit">Send message <span aria-hidden="true">→</span></button>
          {sent && <p className="contact-success" role="status">Thanks for reaching out! This demo form doesn’t send data, but your message is ready for our team.</p>}
        </form>
      </div>
    </section>
  );
}
