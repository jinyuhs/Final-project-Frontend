// src/pages/Home.js
import React from 'react';
import { Link } from 'react-router-dom';
import { FaUserGraduate, FaBookOpen, FaHandshake, FaShieldAlt, FaClock } from 'react-icons/fa';
import './Home.css';

export default function Home() {
  const heroStyle = {
    backgroundImage: 'url(/hero.jpg)',   // served from public/hero.jpg
    backgroundSize: 'cover',
    backgroundPosition: 'center',
  };

  return (
    <>
      {/* HERO */}
      <div className="home-hero" style={heroStyle}>
        <div className="home-overlay" />
        <div className="home-content">
          {/* Crest spot (use your own /logo.png) */}
          <img className="home-crest" src="/logo.png" alt="University Crest" />

          <h1 className="home-title">
            A Refined Enrollment Experience for <span>Modern Universities</span>
          </h1>

          <p className="home-sub">
            Streamline admissions and enrollment with a polished interface. Manage students, courses,
            sections, instructors, and faculties with confidence — fully integrated with your Spring Boot
            + PostgreSQL backend.
          </p>

          <div className="home-points">
            <div><FaShieldAlt /> Secure, reliable, production-friendly stack</div>
            <div><FaClock /> Real-time updates and smooth workflows</div>
          </div>

          <div className="home-cta">
            <Link className="home-btn primary" to="/students">Get Started</Link>
            <Link className="home-btn ghost" to="/enroll">Enroll a Student</Link>
          </div>
        </div>
      </div>

      {/* FEATURE STRIP */}
      <section className="features-royal">
        <div className="feature-card">
          <div className="f-icon"><FaUserGraduate /></div>
          <h4>Student-Centric</h4>
          <p>Create and manage student profiles, view histories, and track enrollments with clarity.</p>
        </div>
        <div className="feature-card">
          <div className="f-icon"><FaBookOpen /></div>
          <h4>Organized Curriculum</h4>
          <p>Structure courses and sections, assign instructors, and keep links consistent and clean.</p>
        </div>
        <div className="feature-card">
          <div className="f-icon"><FaHandshake /></div>
          <h4>Guided Enrollment</h4>
          <p>Friction-free enrollment with validations that prevent conflicts and duplicates.</p>
        </div>
      </section>

      {/* ABOUT */}
      <section className="about-royal">
        <div className="about-wrap">
          <h2>Built for Registrars & Departments</h2>
          <p>
            From admissions to semester planning, the system blends performance with a refined red-and-white
            visual language inspired by top universities. Swap the hero background at <code>public/hero.jpg</code>
            and add your crest at <code>public/logo.png</code>.
          </p>
          <p className="muted">
            Tip: Keep images large and high-contrast; the overlay ensures text remains readable.
          </p>
        </div>
      </section>
    </>
  );
}
