import React from "react";
import { Link } from "react-router-dom";
import courses from "../data/courses.js";

export default function Courses() {
  return (
    <section className="inner-page content-width">
      <div className="page-intro courses-intro">
        <span className="eyebrow dark-eyebrow">FIND WHAT FIRES YOU UP</span>
        <h1>Explore our courses</h1>
        <p>Good things start with a question. Browse a few of the paths you can take at Northstar.</p>
      </div>
      <div className="course-grid">
        {courses.map((course, index) => (
          <article className="course-card" key={course.name}>
            <div className={`course-art course-art-${index + 1}`}>
              <span className="course-category">{course.category}</span>
              <span className="course-icon" aria-hidden="true">{course.icon}</span>
              <span className="course-index">0{index + 1}</span>
            </div>
            <div className="course-card-content">
              <span className="course-duration">{course.duration} <span aria-hidden="true">·</span> Full-time</span>
              <h2>{course.name}</h2>
              <p>{course.description}</p>
              <Link className="text-link" to="/register">Choose this course <span aria-hidden="true">↗</span></Link>
            </div>
          </article>
        ))}
      </div>
      <div className="courses-bottom">
        <p>Not sure which one is right for you?</p>
        <Link className="button button-primary" to="/contact">Talk to our team <span aria-hidden="true">→</span></Link>
      </div>
    </section>
  );
}
