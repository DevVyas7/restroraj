import React, { useEffect } from 'react';
import {
  ArrowRight,
  Building2,
  Users,
  Package,
  Receipt,
  ShieldCheck,
  Check,
  Info,
} from 'lucide-react';
import { Button } from '../components/Button';
import { SectionHeading } from '../components/SectionHeading';
import { CTASection } from '../components/CTASection';
import { BranchSwitcherPreview } from '../components/multibranch/BranchSwitcherPreview';
import './MultiBranch.css';

const separateOps = [
  {
    icon: Users,
    title: 'Separate staff per branch',
    desc: 'Each outlet keeps its own staff records, attendance, and job-based access.',
  },
  {
    icon: Package,
    title: 'Separate stock per branch',
    desc: 'Inventory, recipes, and purchases stay organised per location so stock never mixes.',
  },
  {
    icon: Receipt,
    title: 'Separate bills per branch',
    desc: 'Orders, bills, and sales totals belong clearly to the outlet where they happened.',
  },
];

const ownerSummaryRows = [
  { branch: 'Main Branch', bills: '148', staff: '12', stock: 'Separate', sales: '₹62,400' },
  { branch: 'City Centre', bills: '96', staff: '8', stock: 'Separate', sales: '₹38,150' },
  { branch: 'Westside Outlet', bills: '112', staff: '9', stock: 'Separate', sales: '₹41,200' },
  { branch: 'North Branch', bills: '84', staff: '7', stock: 'Separate', sales: '₹29,800' },
];

export function MultiBranch() {
  useEffect(() => {
    document.title = 'RestroRaj for Multi-Branch & Franchises | One Login Across Outlets';
    const metaDesc = document.querySelector('meta[name="description"]');
    const previousDesc = metaDesc?.getAttribute('content') || '';
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Manage multiple restaurant branches or franchises from one login. Switch between outlets or see them together with separate staff, stock, bills, and job-based permissions.'
      );
    }
    return () => {
      if (metaDesc && previousDesc) {
        metaDesc.setAttribute('content', previousDesc);
      }
    };
  }, []);

  return (
    <div className="mb-page">
      {/* 1. Hero */}
      <section className="mb-hero section--dark">
        <div className="container mb-hero__grid">
          <div className="mb-hero__content">
            <span className="eyebrow eyebrow--dark">For Multi-Branch &amp; Franchise Businesses</span>
            <h1>Every branch connected. Every outlet under control.</h1>
            <p className="mb-hero__desc">
              Manage multiple outlets from one login. Switch between branches or review them
              together while keeping each location’s staff, stock, and bills neatly separated.
            </p>
            <div className="mb-hero__actions">
              <Button to="/demo" variant="mint" size="lg">
                Book a Free Demo
                <ArrowRight size={17} aria-hidden="true" />
              </Button>
              <Button to="/features" variant="outline-dark" size="lg">
                Explore Features
              </Button>
            </div>
            <ul className="mb-hero__facts">
              <li><Building2 size={13} aria-hidden="true" />One login for all branches</li>
              <li><Users size={13} aria-hidden="true" />Separate staff, stock &amp; bills</li>
              <li><ShieldCheck size={13} aria-hidden="true" />Role-based permissions</li>
            </ul>
          </div>

          <div className="mb-hero__visual">
            <BranchSwitcherPreview />
          </div>
        </div>
      </section>

      {/* 2. Separate Operations per Branch */}
      <section className="section section--surface" id="separate-operations">
        <div className="container">
          <SectionHeading
            eyebrow="Clean Branch Separation"
            title="Separate operations for every outlet."
            description="Keep records distinct for each location so busy branches stay accountable without mixing entries across outlets."
            align="center"
          />

          <div className="mb-ops-grid">
            {separateOps.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="mb-ops-card">
                  <span className="mb-ops-icon" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Owner Consolidated Overview */}
      <section className="section" id="owner-overview">
        <div className="container">
          <SectionHeading
            eyebrow="Owner Overview"
            title="Switch between branches or view them together."
            description="Review sample outlet totals side by side from a single owner login. All names and numbers below are illustrative."
          />

          <div className="mb-table-card">
            <div className="mb-table-wrap">
              <table className="mb-table">
                <thead>
                  <tr>
                    <th>Outlet (Sample)</th>
                    <th>Bills</th>
                    <th>Staff</th>
                    <th>Stock</th>
                    <th>Sample Sales</th>
                  </tr>
                </thead>
                <tbody>
                  {ownerSummaryRows.map((row) => (
                    <tr key={row.branch}>
                      <td className="mb-table__name">{row.branch}</td>
                      <td className="tabular-nums">{row.bills}</td>
                      <td className="tabular-nums">{row.staff}</td>
                      <td>{row.stock}</td>
                      <td className="tabular-nums mb-table__amt">{row.sales}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mb-table-note">
              Illustrative sample data only — not live synchronised data from a running backend.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Staff Roles and Permissions */}
      <section className="section section--alt" id="permissions">
        <div className="container mb-split">
          <div className="mb-copy">
            <span className="eyebrow">Access Control</span>
            <h2>Everyone sees only what their job needs.</h2>
            <p className="mb-lead">
              RestroRaj supports job-based permissions and owner approvals across branches so
              day-to-day teams focus on service while sensitive figures stay restricted.
            </p>
            <ul className="mb-checklist">
              <li>
                <span className="mb-check" aria-hidden="true"><Check size={14} /></span>
                <span>Staff see sales totals only if their job role permits it.</span>
              </li>
              <li>
                <span className="mb-check" aria-hidden="true"><Check size={14} /></span>
                <span>Helpers can take orders without seeing prices.</span>
              </li>
              <li>
                <span className="mb-check" aria-hidden="true"><Check size={14} /></span>
                <span>Activity log and two-step login help protect account oversight.</span>
              </li>
            </ul>
          </div>

          <div className="mb-role-card" aria-label="Illustrative role visibility summary">
            <h3>Role visibility principles</h3>
            <ul>
              <li>
                <strong>Owner</strong>
                <span>One login to switch branches or view outlets together</span>
              </li>
              <li>
                <strong>Job-based roles</strong>
                <span>Access limited to what each job requires</span>
              </li>
              <li>
                <strong>Helpers</strong>
                <span>Take orders without seeing prices</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 5. Branch Plans */}
      <section className="section section--surface" id="branch-plans">
        <div className="container">
          <div className="mb-plan-banner">
            <div className="mb-plan-banner__icon" aria-hidden="true">
              <Info size={20} />
            </div>
            <div>
              <h2>Branch limits depend on your selected plan.</h2>
              <p>
                Plan names, outlet limits, and pricing are not published yet (<code>[CONFIRM PRICES]</code>).
                Book a free demo to confirm the right multi-branch setup for your business.
              </p>
            </div>
            <Button to="/demo" variant="primary">
              Confirm in a demo
              <ArrowRight size={16} aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>

      {/* 6. Closing CTA */}
      <CTASection
        eyebrow="Free Demo"
        title="Bring every outlet into one view."
        description="Book a free demo to see how RestroRaj handles multiple branches under one login."
        primaryLabel="Book a Free Demo"
        primaryTo="/demo"
        secondaryLabel="Explore All Features"
        secondaryTo="/features"
      />
    </div>
  );
}
