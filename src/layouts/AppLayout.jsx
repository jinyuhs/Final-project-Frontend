import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import '../styles/theme.css';

export default function AppLayout() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Sidebar />
      </aside>

      <main className="main">
        {/* Top header (optional). Remove if you don’t want it */}
        {/* <div className="page-header">
          <h3 className="title mb-1">University Management</h3>
          <div className="subtitle">Admin console</div>
        </div> */}

        {/* Routed page content renders here */}
        <Outlet />
      </main>
    </div>
  );
}
