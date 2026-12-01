import React, { useState } from "react";
import { Link } from "react-router-dom";
import courses from "../data/courses.js";

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  dateOfBirth: "",
  gender: "",
  course: "",
  address: "",
};

export default function Registration() {
  const [form, setForm] = useState(emptyForm);
  const [success, setSuccess] = useState(false);

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
    setSuccess(false);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const registration = { ...form, registeredAt: new Date().toISOString() };

    try {
      window.localStorage.setItem("studentRegistration", JSON.stringify(registration));
      setSuccess(true);
    } catch (error) {
      console.error("Could not save student registration:", error);
      window.alert("Your registration could not be saved in this browser. Please check your browser storage settings and try again.");
    }
  }

  function handleReset() {
    setForm(emptyForm);
    setSuccess(false);
  }

  return (
    <section className="inner-page content-width">
      <div className="page-intro">
        <span className="eyebrow dark-eyebrow">YOUR NORTHSTAR STORY STARTS HERE</span>
        <h1>Student registration</h1>
        <p>Tell us a little about yourself. Fields marked with <span className="required-mark">*</span> are required.</p>
      </div>
      <div className="form-layout">
        <form className="portal-form" onSubmit={handleSubmit}>
          <div className="form-section-title"><span>01</span><h2>Your details</h2></div>
          <div className="form-grid">
            <label className="field">
              <span>Full name <b>*</b></span>
              <input name="name" value={form.name} onChange={handleChange} autoComplete="name" placeholder="e.g. Alex Morgan" required maxLength={100} />
            </label>
            <label className="field">
              <span>Email address <b>*</b></span>
              <input name="email" type="email" value={form.email} onChange={handleChange} autoComplete="email" placeholder="you@example.com" required maxLength={254} />
            </label>
            <label className="field">
              <span>Phone number <b>*</b></span>
              <input name="phone" type="tel" value={form.phone} onChange={handleChange} autoComplete="tel" placeholder="+1 (555) 000-0000" required pattern="[0-9+(). -]{7,20}" title="Enter a phone number using 7 to 20 digits, spaces, or phone symbols." />
            </label>
            <label className="field">
              <span>Date of birth <b>*</b></span>
              <input name="dateOfBirth" type="date" value={form.dateOfBirth} onChange={handleChange} autoComplete="bday" max={new Date().toISOString().slice(0, 10)} required />
            </label>
            <label className="field">
              <span>Gender <b>*</b></span>
              <select name="gender" value={form.gender} onChange={handleChange} required>
                <option value="">Select an option</option>
                <option>Female</option>
                <option>Male</option>
                <option>Non-binary</option>
                <option>Prefer not to say</option>
              </select>
            </label>
            <label className="field">
              <span>Course of interest <b>*</b></span>
              <select name="course" value={form.course} onChange={handleChange} required>
                <option value="">Choose a course</option>
                {courses.map((course) => <option key={course.name}>{course.name}</option>)}
              </select>
            </label>
            <label className="field field-full">
              <span>Address <b>*</b></span>
              <textarea name="address" value={form.address} onChange={handleChange} autoComplete="street-address" rows="3" placeholder="Street, city, and postal code" required maxLength={300} />
            </label>
          </div>
          <div className="form-actions">
            <button className="button button-primary" type="submit">Submit registration <span aria-hidden="true">→</span></button>
            <button className="button button-quiet" type="reset" onClick={handleReset}>Reset form</button>
          </div>
          {success && (
            <div className="success-message" role="status">
              <span className="success-icon" aria-hidden="true">✓</span>
              <span><strong>Registration saved.</strong> Your details are ready to view on your <Link to="/profile">student profile</Link>.</span>
            </div>
          )}
        </form>
        <aside className="form-aside">
          <span className="aside-icon" aria-hidden="true">✳</span>
          <span className="eyebrow dark-eyebrow">A NOTE FROM US</span>
          <h2>You're in good company.</h2>
          <p>Choosing what comes next is a big deal. We’ve made this first step simple so you can focus on the possibilities ahead.</p>
          <div className="aside-divider" />
          <p className="aside-footnote">Your information is stored in this browser for this project demo. No server or database is connected.</p>
        </aside>
      </div>
    </section>
  );
}
