import React from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutGrid,
  ChefHat,
  Receipt,
  Package,
  Users,
  BarChart3,
  ClipboardList,
  CheckCircle2,
  ArrowRight,
  Utensils,
  Coffee,
  Zap,
  PackageCheck,
  Building2,
} from 'lucide-react';
import './FeatureCard.css';

const iconMap = {
  LayoutGrid,
  ChefHat,
  Receipt,
  Package,
  Users,
  BarChart3,
  ClipboardList,
  CheckCircle2,
  Utensils,
  Coffee,
  Zap,
  PackageCheck,
  Building2,
};

export function FeatureCard({ icon, title, description, meta, href }) {
  const Icon = iconMap[icon] || LayoutGrid;

  return (
    <article className="feature-card">
      <div className="feature-card__top">
        <span className="feature-card__icon" aria-hidden="true">
          <Icon size={20} strokeWidth={2} />
        </span>
        {meta && <span className="feature-card__meta">{meta}</span>}
      </div>
      <h3 className="feature-card__title">{title}</h3>
      <p className="feature-card__desc">{description}</p>
      {href && (
        <Link to={href} className="feature-card__link">
          Explore details
          <ArrowRight size={15} aria-hidden="true" />
        </Link>
      )}
    </article>
  );
}
