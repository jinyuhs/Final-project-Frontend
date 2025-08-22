import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  FaHome, FaUsers, FaBookOpen, FaChalkboardTeacher, FaUniversity, FaLayerGroup, FaSignInAlt
} from 'react-icons/fa';
import './Sidebar.css';

export default function Sidebar() {
  return (
    <aside className="u-sidebar">
      <div className="u-brand">
        {/* Add your crest/logo in /public/logo.png */}
        <img src="/logo.png" alt="University Logo" className="u-brand-img" />
      </div>

      <nav className="u-nav">
        <div className="u-section-label">Navigate</div>
        <NavLink to="/" end className="u-link">
          <span className="u-ico"><FaHome /></span>
          <span className="u-txt">Home</span>
        </NavLink>

        <div className="u-section-label">Management</div>
        <NavLink to="/students" className="u-link">
          <span className="u-ico"><FaUsers /></span>
          <span className="u-txt">Students</span>
        </NavLink>
        <NavLink to="/courses" className="u-link">
          <span className="u-ico"><FaBookOpen /></span>
          <span className="u-txt">Courses</span>
        </NavLink>
        <NavLink to="/sections" className="u-link">
          <span className="u-ico"><FaLayerGroup /></span>
          <span className="u-txt">Sections</span>
        </NavLink>
        <NavLink to="/instructors" className="u-link">
          <span className="u-ico"><FaChalkboardTeacher /></span>
          <span className="u-txt">Instructors</span>
        </NavLink>
        <NavLink to="/faculties" className="u-link">
          <span className="u-ico"><FaUniversity /></span>
          <span className="u-txt">Faculties</span>
        </NavLink>

        <div className="u-divider" />

        <NavLink to="/enroll" className="u-link">
          <span className="u-ico"><FaSignInAlt /></span>
          <span className="u-txt">Enroll</span>
        </NavLink>
      </nav>

      <div className="u-sidebar-footer">
        <div className="u-foot-card">
          <div className="u-foot-title">Registrar Tips</div>
          <div className="u-foot-note">
            Keep records accurate and in sync before term close.
          </div>
        </div>
      </div>
    </aside>
  );
}
