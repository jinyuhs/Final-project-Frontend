// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// layout & nav
import Sidebar from './components/Sidebar';

// pages/components
import Home from './pages/Home';
import StudentList from './components/StudentList';
import CourseList from './components/CourseList';
import SectionList from './components/SectionList';
import InstructorList from './components/InstructorList';
import FacultyList from './components/FacultyList';
import EnrollStudent from './components/EnrollStudent';

// global styles
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/theme.css';
import './components/Sidebar.css'; // <-- new

export default function App() {
  return (
    <Router>
      <div className="u-shell">
        <Sidebar />
        <main className="u-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/students" element={<StudentList />} />
            <Route path="/courses" element={<CourseList />} />
            <Route path="/sections" element={<SectionList />} />
            <Route path="/instructors" element={<InstructorList />} />
            <Route path="/faculties" element={<FacultyList />} />
            <Route path="/enroll" element={<EnrollStudent />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
