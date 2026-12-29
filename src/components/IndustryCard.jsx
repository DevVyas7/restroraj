import React from 'react';
import { Link } from 'react-router-dom';
import { Utensils, Coffee, Zap, PackageCheck, Building2, ArrowUpRight } from 'lucide-react';
import './IndustryCard.css';

const iconMap = {
  Utensils,
  Coffee,
  Zap,
  PackageCheck,
  Building2,
};

export function IndustryCard({ icon, title, description, href }) {
  const Icon = iconMap[icon] || Utensils;

  return (
    <Link to={href} className="industry-card">
      <div className="industry-card__header">
        <span className="industry-card__icon" aria-hidden="true">
          <Icon size={20} strokeWidth={2} />
        </span>
        <ArrowUpRight size={18} className="industry-card__arrow" aria-hidden="true" />
      </div>
      <h3 className="industry-card__title">{title}</h3>
      <p className="industry-card__desc">{description}</p>
    </Link>
  );
}
