import React from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow">
      <div className="container">
        <Link className="navbar-brand" to="/">University Management</Link>
        <div className="collapse navbar-collapse">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item"><Link className="nav-link" to="/students">Students</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/courses">Courses</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/faculty">Faculty</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/instructors">Instructors</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/sections">Sections</Link></li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
