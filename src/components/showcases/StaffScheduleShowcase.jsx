import React, { useState } from 'react';
import { Users, CheckCircle2, Clock } from 'lucide-react';
import './showcases.css';

const initialStaff = [
  { id: 's1', name: 'Head Chef', role: 'Kitchen', shift: '10:00 – 22:00', status: 'Present', startPct: 8, spanPct: 76 },
  { id: 's2', name: 'Tandoor Cook', role: 'Kitchen', shift: '11:00 – 23:00', status: 'Present', startPct: 16, spanPct: 76 },
  { id: 's3', name: 'Floor Captain A', role: 'Floor', shift: '12:00 – 22:00', status: 'Present', startPct: 24, spanPct: 62 },
  { id: 's4', name: 'Cashier Desk', role: 'Counter', shift: '10:00 – 20:00', status: 'Break', startPct: 8, spanPct: 62 },
  { id: 's5', name: 'Helper Staff', role: 'Kitchen', shift: 'Weekly Off', status: 'Off', startPct: 0, spanPct: 0 },
];

export function StaffScheduleShowcase() {
  const [staff, setStaff] = useState(initialStaff);

  const cycleStatus = (id) => {
    const order = ['Present', 'Break', 'Off'];
    setStaff((prev) =>
      prev.map((s) => {
        if (s.id !== id) return s;
        const next = order[(order.indexOf(s.status) + 1) % order.length];
        return { ...s, status: next };
      })
    );
  };

  const presentCount = staff.filter((s) => s.status === 'Present' || s.status === 'Break').length;

  return (
    <div className="sc-shell" aria-label="Interactive staff scheduling and attendance matrix">
      <div className="sc-topbar sc-topbar--light">
        <span className="sc-topbar__label sc-topbar__label--dark">
          <Users size={14} aria-hidden="true" />
          Shifts &amp; Attendance Preview (Sample)
        </span>
        <span className="sc-status-pill sc-status-pill--ok tabular-nums">
          <CheckCircle2 size={12} aria-hidden="true" />
          {presentCount} / {staff.length} Active
        </span>
      </div>

      <div className="staff-body">
        <div className="staff-hours" aria-hidden="true">
          <span>Staff Role</span>
          <div className="staff-hours__axis tabular-nums">
            <span>10 AM</span>
            <span>2 PM</span>
            <span>6 PM</span>
            <span>10 PM</span>
          </div>
          <span style={{ textAlign: 'right' }}>Status</span>
        </div>

        <div className="staff-rows">
          {staff.map((person) => (
            <div key={person.id} className="staff-row">
              <div className="staff-row__info">
                <strong>{person.name}</strong>
                <span>{person.role} · {person.shift}</span>
              </div>

              <div className="staff-track" aria-hidden="true">
                {person.spanPct > 0 ? (
                  <div
                    className={`staff-bar staff-bar--${person.status.toLowerCase()}`}
                    style={{ left: `${person.startPct}%`, width: `${person.spanPct}%` }}
                  />
                ) : (
                  <span className="staff-off-label">Day off</span>
                )}
              </div>

              <button
                type="button"
                className={`staff-chip staff-chip--${person.status.toLowerCase()}`}
                onClick={() => cycleStatus(person.id)}
                title="Click to toggle attendance status"
              >
                {person.status === 'Break' && <Clock size={10} aria-hidden="true" />}
                {person.status}
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="sc-footer-note">
        Illustrative attendance toggle preview · Click any pill · Sample role data
      </div>
    </div>
  );
}
