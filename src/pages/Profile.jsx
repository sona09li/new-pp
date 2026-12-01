import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function readRegistration() {
  try {
    const saved = window.localStorage.getItem("studentRegistration");
    return saved ? JSON.parse(saved) : null;
  } catch (error) {
    console.error("Could not read student registration:", error);
    return null;
  }
}

export default function Profile() {
  const [registration, setRegistration] = useState(readRegistration);

  useEffect(() => {
    function syncRegistration(event) {
      if (event.key === "studentRegistration") setRegistration(readRegistration());
    }
    window.addEventListener("storage", syncRegistration);
    return () => window.removeEventListener("storage", syncRegistration);
  }, []);

  if (!registration) {
    return (
      <section className="empty-profile content-width">
        <div className="empty-profile-mark" aria-hidden="true">N</div>
        <span className="eyebrow dark-eyebrow">YOUR SPACE AT NORTHSTAR</span>
        <h1>Your profile is<br />waiting for you.</h1>
        <p>Once you’ve completed the student registration form, your submitted information will show up here.</p>
        <Link className="button button-primary" to="/register">Start registration <span aria-hidden="true">→</span></Link>
      </section>
    );
  }

  const details = [
    { label: "Full name", value: registration.name },
    { label: "Email address", value: registration.email },
    { label: "Phone number", value: registration.phone },
    { label: "Date of birth", value: registration.dateOfBirth ? new Date(`${registration.dateOfBirth}T00:00:00`).toLocaleDateString() : "" },
    { label: "Gender", value: registration.gender },
    { label: "Course of interest", value: registration.course },
    { label: "Address", value: registration.address, full: true },
  ];

  return (
    <section className="inner-page content-width profile-page">
      <div className="page-intro">
        <span className="eyebrow dark-eyebrow">YOUR SPACE AT NORTHSTAR</span>
        <h1>Student profile</h1>
        <p>Here’s the information you shared with us.</p>
      </div>
      <article className="profile-card">
        <div className="profile-card-head">
          <div className="profile-avatar" aria-hidden="true">{registration.name?.charAt(0).toUpperCase()}</div>
          <div><span className="eyebrow dark-eyebrow">REGISTERED STUDENT</span><h2>{registration.name}</h2><p>{registration.course}</p></div>
          <Link className="profile-edit-link" to="/register">Edit details <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="profile-details">
          {details.map((detail) => (
            <div className={`profile-detail${detail.full ? " detail-full" : ""}`} key={detail.label}>
              <span>{detail.label}</span><strong>{detail.value || "—"}</strong>
            </div>
          ))}
        </div>
        <p className="profile-storage-note">This information is saved in this browser only.</p>
      </article>
    </section>
  );
}
