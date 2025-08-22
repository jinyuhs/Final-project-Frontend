import React from 'react';

export default function Header() {
  return (
    <header className="header">
      <div className="brand">University Management</div>
      <div className="spacer" />
      <div className="top-actions">
        <button type="button">Help</button>
        <button type="button">Account</button>
      </div>
    </header>
  );
}
