// src/components/PageHero.js
import React from 'react';
import './PageHero.css';

export default function PageHero({ title, subtitle }) {
  return (
    <div className="page-hero">
      <div className="page-hero__overlay" />
      <div className="page-hero__content">
        <h1 className="page-hero__title">{title}</h1>
        {subtitle && <p className="page-hero__subtitle">{subtitle}</p>}
      </div>
    </div>
  );
}
