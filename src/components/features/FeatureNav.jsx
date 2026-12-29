import React, { useEffect, useState } from 'react';
import { featureGroups } from '../../data/featuresPage';
import './FeatureNav.css';

export function FeatureNav() {
  const [activeId, setActiveId] = useState(featureGroups[0].id);

  useEffect(() => {
    const sections = featureGroups
      .map((g) => document.getElementById(g.id))
      .filter(Boolean);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-120px 0px -65% 0px', threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleClick = (e, id) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
      setActiveId(id);
    }
  };

  return (
    <nav className="feature-nav" aria-label="Feature categories">
      <div className="container">
        <ul className="feature-nav__list">
          {featureGroups.map((group) => (
            <li key={group.id}>
              <a
                href={`#${group.id}`}
                className={`feature-nav__link ${activeId === group.id ? 'is-active' : ''}`}
                aria-current={activeId === group.id ? 'true' : undefined}
                onClick={(e) => handleClick(e, group.id)}
              >
                {group.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
