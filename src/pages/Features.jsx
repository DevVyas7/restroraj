import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Check,
  Sun,
  Flame,
  Receipt,
  Moon,
  WifiOff,
  Wifi,
} from 'lucide-react';
import { Button } from '../components/shared/Button';
import { CTASection } from '../components/shared/CTASection';
import './Features.css';

gsap.registerPlugin(ScrollTrigger);

const FEATURE_SHIFTS = [
  {
    id: 'morning-setup',
    clock: '7:00 AM',
    shift: 'Morning Setup',
    icon: Sun,
    heading: 'Before the doors open.',
    cards: [
      {
        id: 'menu-management',
        title: 'Menu photo import',
        summary: 'Snap your printed menu once and review every dish before saving.',
        bullets: [
          'Reads Gujarati, Hindi & English photos',
          'Veg, Non-Veg, Egg & Jain tags',
          'Bulk price updates with Undo',
          'Sizes, add-ons & item notes',
        ],
        diagram: (
          <svg viewBox="0 0 320 124" className="pm-diag-svg" aria-hidden="true">
            {/* Printed Paper Menu */}
            <rect x="12" y="14" width="76" height="96" rx="6" fill="#FFFFFF" stroke="#B8C8C8" strokeWidth="1.5" />
            <rect x="20" y="22" width="40" height="5" rx="2.5" fill="#0F5C5C" />
            <line x1="20" y1="36" x2="78" y2="36" stroke="#CBD5D5" strokeWidth="2.5" />
            <line x1="20" y1="48" x2="72" y2="48" stroke="#CBD5D5" strokeWidth="2.5" />
            <line x1="20" y1="60" x2="76" y2="60" stroke="#CBD5D5" strokeWidth="2.5" />
            <line x1="20" y1="72" x2="68" y2="72" stroke="#CBD5D5" strokeWidth="2.5" />
            <text x="50" y="98" textAnchor="middle" fontSize="8" fontWeight="700" fill="#4F5E5E">MENU</text>
            {/* Camera Scan Beam (animates once on hover/scroll) */}
            <rect x="14" y="20" width="72" height="5" rx="2" fill="#0F5C5C" opacity="0.75" className="pm-scan-beam" />

            {/* Camera snapping the menu */}
            <path d="M90 62 H105 M157 62 H174" stroke="#0F5C5C" strokeWidth="1.8" strokeDasharray="4 3" className="pm-flow-once" />
            <rect x="106" y="42" width="50" height="38" rx="7" fill="#0F5C5C" stroke="#0B4A4A" strokeWidth="1.5" />
            <rect x="119" y="36" width="18" height="7" rx="2" fill="#0B4A4A" />
            <circle cx="131" cy="61" r="11" fill="#FFFFFF" stroke="#9ADBD5" strokeWidth="2" />
            <circle cx="131" cy="61" r="5" fill="#0B4A4A" />
            <circle cx="147" cy="49" r="2.5" fill="#9ADBD5" />

            {/* Digital Menu List */}
            <rect x="176" y="10" width="132" height="104" rx="10" fill="#FFFFFF" stroke="#0F5C5C" strokeWidth="1.6" />
            <path d="M176 20 C176 14.5 180.5 10 186 10 H298 C303.5 10 308 14.5 308 20 V29 H176 Z" fill="#0B4A4A" />
            <text x="242" y="23" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#FFFFFF">Menu List</text>

            <g className="pm-pop pm-pop--1">
              <rect x="184" y="35" width="116" height="18" rx="4" fill="#F7F9F9" stroke="#E3EAEA" strokeWidth="1" />
              <circle cx="193" cy="44" r="3" fill="#12752A" />
              <text x="201" y="47" fontSize="8" fontWeight="600" fill="#101A1A">Paneer Tikka</text>
              <text x="293" y="47" textAnchor="end" fontSize="7.5" fontWeight="700" fill="#0F5C5C">₹260</text>
            </g>

            <g className="pm-pop pm-pop--2">
              <rect x="184" y="57" width="116" height="18" rx="4" fill="#F7F9F9" stroke="#E3EAEA" strokeWidth="1" />
              <circle cx="193" cy="66" r="3" fill="#12752A" />
              <text x="201" y="69" fontSize="8" fontWeight="600" fill="#101A1A">Dal Tadka · Jain</text>
              <text x="293" y="69" textAnchor="end" fontSize="7.5" fontWeight="700" fill="#0F5C5C">₹190</text>
            </g>

            <g className="pm-pop pm-pop--3">
              <rect x="184" y="79" width="116" height="18" rx="4" fill="#F7F9F9" stroke="#E3EAEA" strokeWidth="1" />
              <circle cx="193" cy="88" r="3" fill="#A84300" />
              <text x="201" y="91" fontSize="8" fontWeight="600" fill="#101A1A">Egg Roll</text>
              <text x="293" y="91" textAnchor="end" fontSize="7.5" fontWeight="700" fill="#0F5C5C">₹140</text>
            </g>

            <rect x="212" y="100" width="60" height="10" rx="5" fill="#12752A" />
            <text x="242" y="107.5" textAnchor="middle" fontSize="6.5" fontWeight="700" fill="#FFFFFF">Saved</text>
          </svg>
        ),
      },
      {
        id: 'stock-purchases',
        title: 'Stock, recipes & purchases',
        summary: 'Ingredients go down automatically by recipe while supplier bills stay tracked.',
        bullets: [
          'Recipe-based stock reduction',
          'Low-stock ingredient alerts',
          'Supplier bills, dues & returns',
          'AI recipe ideas (paid add-on)',
        ],
        diagram: (
          <svg viewBox="0 0 320 124" className="pm-diag-svg" aria-hidden="true">
            {/* Sold Dish Plate */}
            <circle cx="48" cy="56" r="28" fill="#FFFFFF" stroke="#0F5C5C" strokeWidth="1.8" />
            <circle cx="48" cy="56" r="19" fill="#D5E6E5" />
            <text x="48" y="59" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0B4A4A">1 Dish</text>
            <text x="48" y="102" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#4F5E5E">Sold</text>

            <path d="M80 56 H108" stroke="#B5743C" strokeWidth="1.8" strokeDasharray="4 3" className="pm-flow-once" />

            {/* Paneer Jar with dropping level */}
            <rect x="114" y="20" width="76" height="72" rx="8" fill="#FFFFFF" stroke="#0F5C5C" strokeWidth="1.8" />
            <rect x="124" y="12" width="56" height="9" rx="3" fill="#0B4A4A" />
            <clipPath id="pm-jar-clip">
              <rect x="118" y="24" width="68" height="64" rx="5" />
            </clipPath>
            <g clipPath="url(#pm-jar-clip)">
              <rect x="118" y="32" width="68" height="56" fill="#D5E6E5" className="pm-jar-level" />
            </g>
            <line x1="122" y1="44" x2="132" y2="44" stroke="#B8C8C8" strokeWidth="1.4" />
            <line x1="122" y1="60" x2="132" y2="60" stroke="#B8C8C8" strokeWidth="1.4" />
            <path d="M152 29 V45 M146 39 L152 46 L158 39" fill="none" stroke="#A84300" strokeWidth="2" strokeLinecap="round" />
            <text x="152" y="76" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0B4A4A">1.8 kg</text>

            <g className="pm-pop pm-pop--2">
              <rect x="116" y="96" width="72" height="18" rx="9" fill="#FEF2F2" stroke="#B91C1C" strokeWidth="1.2" />
              <text x="152" y="108" textAnchor="middle" fontSize="8" fontWeight="700" fill="#991B1B">Low Alert</text>
            </g>

            <path d="M194 56 H214" stroke="#0F5C5C" strokeWidth="1.8" strokeDasharray="4 3" className="pm-flow-once" />

            {/* Supplier Bill */}
            <path d="M218 18 H304 V98 L296 93 L288 98 L280 93 L272 98 L264 93 L256 98 L248 93 L240 98 L232 93 L218 98 Z" fill="#FFFFFF" stroke="#B8C8C8" strokeWidth="1.5" />
            <text x="261" y="37" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0F5C5C">SUPPLIER BILL</text>
            <line x1="230" y1="49" x2="292" y2="49" stroke="#CBD5D5" strokeWidth="2.2" />
            <line x1="230" y1="60" x2="282" y2="60" stroke="#CBD5D5" strokeWidth="2.2" />
            <rect x="234" y="71" width="54" height="15" rx="7.5" fill="#12752A" />
            <text x="261" y="81.5" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#FFFFFF">Synced</text>
          </svg>
        ),
      },
      {
        id: 'staff-management',
        title: 'Staff, shifts & salary',
        summary: 'Manage attendance, shift allocation, advances, and payslips without a separate tool.',
        bullets: [
          'Daily attendance & overtime',
          'Shifts, swaps & time off',
          'Salary, advances & payslips',
          'Tasks & owner/staff meal logs',
        ],
        diagram: (
          <svg viewBox="0 0 320 124" className="pm-diag-svg" aria-hidden="true">
            {/* Shift Calendar */}
            <rect x="12" y="14" width="94" height="84" rx="8" fill="#FFFFFF" stroke="#0F5C5C" strokeWidth="1.6" />
            <path d="M12 22 C12 17.5 15.5 14 20 14 H98 C102.5 14 106 17.5 106 22 V33 H12 Z" fill="#0B4A4A" />
            <text x="59" y="27" textAnchor="middle" fontSize="8" fontWeight="700" fill="#FFFFFF">SHIFT CALENDAR</text>
            {[
              { x: 20, y: 40, label: 'M', done: true },
              { x: 47, y: 40, label: 'T', done: true },
              { x: 74, y: 40, label: 'W', done: true },
              { x: 20, y: 66, label: 'T', done: true },
              { x: 47, y: 66, label: 'F', done: true },
              { x: 74, y: 66, label: 'S', done: false },
            ].map((cell) => (
              <g key={`${cell.x}-${cell.y}`}>
                <rect x={cell.x} y={cell.y} width="22" height="20" rx="4" fill="#F7F9F9" stroke="#D5E0E0" strokeWidth="1" />
                <text x={cell.x + 5} y={cell.y + 10} fontSize="6.5" fontWeight="700" fill="#4F5E5E">{cell.label}</text>
                {cell.done && (
                  <path
                    d={`M${cell.x + 9} ${cell.y + 13} L${cell.x + 12} ${cell.y + 16} L${cell.x + 18} ${cell.y + 9}`}
                    fill="none"
                    stroke="#12752A"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    className="pm-pop pm-pop--1"
                  />
                )}
              </g>
            ))}
            <text x="59" y="112" textAnchor="middle" fontSize="8" fontWeight="700" fill="#4F5E5E">Shifts &amp; Attendance</text>

            {/* Attendance Ticks */}
            <g>
              <rect x="116" y="20" width="78" height="32" rx="6" fill="#FFFFFF" stroke="#B8C8C8" strokeWidth="1.3" />
              <circle cx="130" cy="36" r="7" fill="#D5E6E5" />
              <circle cx="130" cy="36" r="3.5" fill="#0F5C5C" />
              <text x="141" y="34" fontSize="7.2" fontWeight="700" fill="#101A1A">Helper 1</text>
              <text x="141" y="44" fontSize="6.5" fontWeight="600" fill="#12752A">Present</text>
              <circle cx="183" cy="36" r="6" fill="#12752A" className="pm-pop pm-pop--1" />
              <path d="M180 36 L182 38 L186 34" fill="none" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />

              <rect x="116" y="60" width="78" height="32" rx="6" fill="#FFFFFF" stroke="#B8C8C8" strokeWidth="1.3" />
              <circle cx="130" cy="76" r="7" fill="#D5E6E5" />
              <circle cx="130" cy="76" r="3.5" fill="#0F5C5C" />
              <text x="141" y="74" fontSize="7.2" fontWeight="700" fill="#101A1A">Helper 2</text>
              <text x="141" y="84" fontSize="6.5" fontWeight="600" fill="#12752A">Present</text>
              <circle cx="183" cy="76" r="6" fill="#12752A" className="pm-pop pm-pop--2" />
              <path d="M180 76 L182 78 L186 74" fill="none" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
            </g>

            {/* Payslip sliding out of salary envelope */}
            <g>
              <rect x="206" y="44" width="100" height="54" rx="7" fill="#0B4A4A" />
              <g className="pm-payslip-slide">
                <rect x="216" y="16" width="80" height="44" rx="5" fill="#FFFFFF" stroke="#0F5C5C" strokeWidth="1.4" />
                <text x="256" y="32" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0B4A4A">₹ Payslip</text>
                <line x1="226" y1="40" x2="286" y2="40" stroke="#CBD5D5" strokeWidth="2" />
                <line x1="226" y1="48" x2="270" y2="48" stroke="#CBD5D5" strokeWidth="2" />
              </g>
              <path d="M206 50 L256 76 L306 50 V92 C306 95.5 303.5 98 300 98 H212 C208.5 98 206 95.5 206 92 Z" fill="#0F5C5C" stroke="#0B4A4A" strokeWidth="1.4" />
              <text x="256" y="112" textAnchor="middle" fontSize="8" fontWeight="700" fill="#0B4A4A">Payslip Ready</text>
            </g>
          </svg>
        ),
      },
    ],
  },
  {
    id: 'rush-hour',
    clock: '1:00 PM',
    shift: 'Busy Hours',
    icon: Flame,
    heading: 'When every table fills up.',
    cards: [
      {
        id: 'tables-orders',
        title: 'Tables & quick orders',
        summary: 'See every table status clearly and punch dine-in, takeaway, or delivery orders fast.',
        bullets: [
          'Live free, eating & bill statuses',
          'Merge & split tables with Undo',
          'Reservations & QSR token numbers',
          'Fixed or per-km delivery charge',
        ],
        diagram: (
          <svg viewBox="0 0 320 140" className="pm-diag-svg" aria-hidden="true">
            {/* Top view dining floor: Round table T1 with chairs & plates */}
            <g>
              {/* 4 chairs */}
              <circle cx="44" cy="18" r="6" fill="#FFFFFF" stroke="#0F5C5C" strokeWidth="1.4" />
              <circle cx="44" cy="70" r="6" fill="#FFFFFF" stroke="#0F5C5C" strokeWidth="1.4" />
              <circle cx="18" cy="44" r="6" fill="#FFFFFF" stroke="#0F5C5C" strokeWidth="1.4" />
              <circle cx="70" cy="44" r="6" fill="#FFFFFF" stroke="#0F5C5C" strokeWidth="1.4" />
              {/* Round table */}
              <circle cx="44" cy="44" r="20" fill="#FFFFFF" stroke="#0F5C5C" strokeWidth="1.8" />
              {/* Small plates */}
              <circle cx="44" cy="31" r="3.2" fill="#D5E6E5" stroke="#0F5C5C" strokeWidth="0.9" />
              <circle cx="44" cy="57" r="3.2" fill="#D5E6E5" stroke="#0F5C5C" strokeWidth="0.9" />
              <text x="44" y="48" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0B4A4A">T1</text>
            </g>

            {/* Two rectangular tables sliding together to become T2 + T3 */}
            <g>
              {/* Left half (T2) */}
              <g className="pm-t2-slide">
                <rect x="104" y="16" width="16" height="7" rx="3" fill="#0F5C5C" />
                <rect x="104" y="69" width="16" height="7" rx="3" fill="#0F5C5C" />
                <rect x="92" y="25" width="42" height="42" rx="6" fill="#0F5C5C" stroke="#0B4A4A" strokeWidth="1.5" />
                <circle cx="106" cy="35" r="3.5" fill="#FFFFFF" />
                <circle cx="106" cy="57" r="3.5" fill="#FFFFFF" />
              </g>
              {/* Right half (T3) */}
              <g className="pm-t3-slide">
                <rect x="150" y="16" width="16" height="7" rx="3" fill="#0F5C5C" />
                <rect x="150" y="69" width="16" height="7" rx="3" fill="#0F5C5C" />
                <rect x="136" y="25" width="42" height="42" rx="6" fill="#0F5C5C" stroke="#0B4A4A" strokeWidth="1.5" />
                <circle cx="164" cy="35" r="3.5" fill="#FFFFFF" />
                <circle cx="164" cy="57" r="3.5" fill="#FFFFFF" />
              </g>
              {/* Merged label */}
              <rect x="108" y="37" width="54" height="18" rx="4" fill="#0B4A4A" className="pm-pop pm-pop--1" />
              <text x="135" y="50" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF" className="pm-pop pm-pop--1">
                T2 + T3
              </text>

              {/* Small Undo chip */}
              <g className="pm-pop pm-pop--2">
                <rect x="103" y="92" width="64" height="24" rx="12" fill="#FFFFFF" stroke="#0F5C5C" strokeWidth="1.4" />
                <path d="M116 105 C116 101 122 101 123 105 M116 105 L113 102 M116 105 L119 102" fill="none" stroke="#0F5C5C" strokeWidth="1.5" strokeLinecap="round" />
                <text x="142" y="108" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0B4A4A">Undo</text>
              </g>
            </g>

            {/* Counter Token #14 */}
            <g>
              <rect x="206" y="18" width="102" height="98" rx="10" fill="#FFFFFF" stroke="#0F5C5C" strokeWidth="1.6" />
              <path d="M236 42 C236 30 278 30 278 42 Z" fill="#D5E6E5" stroke="#0F5C5C" strokeWidth="1.4" />
              <rect x="230" y="42" width="54" height="5" rx="2.5" fill="#0B4A4A" />
              <text x="257" y="74" textAnchor="middle" fontSize="20" fontWeight="700" fill="#0B4A4A">#14</text>
              <text x="257" y="99" textAnchor="middle" fontSize="12" fontWeight="600" fill="#4F5E5E">Token</text>
            </g>
          </svg>
        ),
      },
      {
        id: 'qr-ordering',
        title: 'Guest QR ordering',
        summary: 'Guests scan a table QR in their browser while staff approve before kitchen.',
        bullets: [
          'Opens in phone browser (no app)',
          'Order, call staff, or ask for bill',
          'Alerts move to next helper if busy',
          'Staff confirm before kitchen sees it',
        ],
        diagram: (
          <svg viewBox="0 0 320 140" className="pm-diag-svg" aria-hidden="true">
            {/* Table QR Stand */}
            <g>
              <rect x="12" y="20" width="58" height="82" rx="7" fill="#FFFFFF" stroke="#0F5C5C" strokeWidth="1.6" />
              <path d="M6 106 H76" stroke="#0B4A4A" strokeWidth="4" strokeLinecap="round" />
              {/* QR Pattern */}
              <rect x="22" y="30" width="14" height="14" fill="none" stroke="#101A1A" strokeWidth="2.2" />
              <rect x="26" y="34" width="6" height="6" fill="#101A1A" />
              <rect x="46" y="30" width="14" height="14" fill="none" stroke="#101A1A" strokeWidth="2.2" />
              <rect x="50" y="34" width="6" height="6" fill="#101A1A" />
              <rect x="22" y="54" width="14" height="14" fill="none" stroke="#101A1A" strokeWidth="2.2" />
              <rect x="26" y="58" width="6" height="6" fill="#101A1A" />
              <rect x="46" y="54" width="6" height="6" fill="#101A1A" />
              <rect x="54" y="62" width="6" height="6" fill="#101A1A" />
              <text x="41" y="90" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0B4A4A">QR</text>
              {/* Scan line */}
              <rect x="15" y="26" width="52" height="4" rx="2" fill="#0F5C5C" opacity="0.8" className="pm-qr-scan" />
            </g>

            <path d="M74 68 H92" stroke="#0F5C5C" strokeWidth="2" strokeDasharray="4 3" className="pm-flow-once" />

            {/* Large Phone showing Menu with Veg marks and Add buttons */}
            <g>
              <rect x="94" y="10" width="128" height="120" rx="12" fill="#FFFFFF" stroke="#0B4A4A" strokeWidth="2" />
              <path d="M94 22 C94 15.4 99.4 10 106 10 H210 C216.6 10 222 15.4 222 22 V30 H94 Z" fill="#0B4A4A" />
              <rect x="142" y="17" width="32" height="4" rx="2" fill="#9ADBD5" />

              {/* Menu Item 1 */}
              <rect x="102" y="38" width="112" height="36" rx="6" fill="#F7F9F9" stroke="#D5E0E0" strokeWidth="1" />
              <rect x="108" y="49" width="12" height="12" rx="2" fill="#FFFFFF" stroke="#12752A" strokeWidth="1.4" />
              <circle cx="114" cy="55" r="3" fill="#12752A" />
              <text x="126" y="59" fontSize="12" fontWeight="700" fill="#101A1A">Tikka</text>
              <rect x="170" y="45" width="38" height="22" rx="5" fill="#0F5C5C" />
              <text x="189" y="60" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">Add</text>

              {/* Menu Item 2 */}
              <rect x="102" y="82" width="112" height="36" rx="6" fill="#F7F9F9" stroke="#D5E0E0" strokeWidth="1" />
              <rect x="108" y="93" width="12" height="12" rx="2" fill="#FFFFFF" stroke="#12752A" strokeWidth="1.4" />
              <circle cx="114" cy="99" r="3" fill="#12752A" />
              <text x="126" y="103" fontSize="12" fontWeight="700" fill="#101A1A">Naan</text>
              <rect x="170" y="89" width="38" height="22" rx="5" fill="#0F5C5C" />
              <text x="189" y="104" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">Add</text>
            </g>

            {/* Order travels to green Staff OK tick */}
            <path d="M224 62 H246" stroke="#12752A" strokeWidth="2.2" strokeDasharray="4 3" className="pm-flow-once" />
            <g className="pm-pop pm-pop--2">
              <circle cx="278" cy="60" r="24" fill="#12752A" />
              <path d="M267 60 L275 68 L290 52" fill="none" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
              <text x="278" y="102" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#0B4A4A">Staff OK</text>
            </g>
          </svg>
        ),
      },
      {
        id: 'kitchen-management',
        title: 'Kitchen screen & KOT slips',
        summary: 'Show waiting times clearly on screen or print slips straight to the stove.',
        bullets: [
          'Yellow/red wait-time colour cues',
          'One list of dishes left to cook',
          'Print kitchen slips (KOT)',
          'Instant ready alert to waiters',
        ],
        diagram: (
          <svg viewBox="0 0 320 140" className="pm-diag-svg" aria-hidden="true">
            {/* Small Thermal Printer feeding newest ticket */}
            <g>
              <g className="pm-ticket-feed">
                <path
                  d="M22 24 H68 V68 L62 64 L56 68 L50 64 L44 68 L38 64 L32 68 L22 68 Z"
                  fill="#FFFFFF"
                  stroke="#B8C8C8"
                  strokeWidth="1.4"
                />
                <text x="45" y="42" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0B4A4A">T2</text>
                <text x="45" y="57" textAnchor="middle" fontSize="12" fontWeight="600" fill="#4F5E5E">New</text>
              </g>
              <rect x="12" y="66" width="66" height="44" rx="8" fill="#0F5C5C" stroke="#0B4A4A" strokeWidth="1.6" />
              <rect x="22" y="66" width="46" height="6" rx="2" fill="#0B4A4A" />
              <circle cx="64" cy="82" r="3" fill="#9ADBD5" />
              <text x="45" y="99" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">KOT</text>
            </g>

            {/* Ticket Rail */}
            <rect x="88" y="14" width="222" height="7" rx="3.5" fill="#0B4A4A" />

            {/* 3 Hanging Torn-Edge Paper Tickets */}
            {/* Ticket 1: Green (Fresh) */}
            <g className="pm-pop pm-pop--1">
              <rect x="116" y="11" width="12" height="12" rx="2" fill="#4F5E5E" />
              <path
                d="M92 21 H156 V114 L150 109 L144 114 L138 109 L132 114 L126 109 L120 114 L114 109 L108 114 L102 109 L92 114 Z"
                fill="#FFFFFF"
                stroke="#12752A"
                strokeWidth="1.6"
              />
              <rect x="92" y="21" width="64" height="22" fill="#12752A" />
              <text x="124" y="36" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">T2 · 4m</text>
              <text x="124" y="62" textAnchor="middle" fontSize="12" fontWeight="600" fill="#101A1A">Naan</text>
              <text x="124" y="80" textAnchor="middle" fontSize="12" fontWeight="600" fill="#101A1A">Paneer</text>
              <text x="124" y="99" textAnchor="middle" fontSize="12" fontWeight="700" fill="#12752A">Fresh</text>
            </g>

            {/* Ticket 2: Orange (Cooking) */}
            <g className="pm-pop pm-pop--2">
              <rect x="192" y="11" width="12" height="12" rx="2" fill="#4F5E5E" />
              <path
                d="M168 21 H232 V114 L226 109 L220 114 L214 109 L208 114 L202 109 L196 114 L190 109 L184 114 L178 109 L168 114 Z"
                fill="#FFFFFF"
                stroke="#A84300"
                strokeWidth="1.6"
              />
              <rect x="168" y="21" width="64" height="22" fill="#A84300" />
              <text x="200" y="36" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">T4 · 11m</text>
              <text x="200" y="62" textAnchor="middle" fontSize="12" fontWeight="600" fill="#101A1A">Dal</text>
              <text x="200" y="80" textAnchor="middle" fontSize="12" fontWeight="600" fill="#101A1A">Roti</text>
              <text x="200" y="99" textAnchor="middle" fontSize="12" fontWeight="700" fill="#A84300">Cook</text>
            </g>

            {/* Ticket 3: Red (Urgent) */}
            <g className="pm-pop pm-pop--3">
              <rect x="268" y="11" width="12" height="12" rx="2" fill="#4F5E5E" />
              <path
                d="M244 21 H308 V114 L302 109 L296 114 L290 109 L284 114 L278 109 L272 114 L266 109 L260 114 L254 109 L244 114 Z"
                fill="#FFFFFF"
                stroke="#B91C1C"
                strokeWidth="1.6"
              />
              <rect x="244" y="21" width="64" height="22" fill="#B91C1C" />
              <text x="276" y="36" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">T7 · 18m</text>
              <text x="276" y="62" textAnchor="middle" fontSize="12" fontWeight="600" fill="#101A1A">Dosa</text>
              <text x="276" y="80" textAnchor="middle" fontSize="12" fontWeight="600" fill="#101A1A">Chai</text>
              <text x="276" y="99" textAnchor="middle" fontSize="12" fontWeight="700" fill="#B91C1C">Urgent</text>
            </g>
          </svg>
        ),
      },
    ],
  },
  {
    id: 'billing-regulars',
    clock: '7:00 PM',
    shift: 'Bills & Regulars',
    icon: Receipt,
    heading: 'At the counter & with regulars.',
    cards: [
      {
        id: 'gst-billing',
        title: 'GST billing & payments',
        summary: 'Generate GST bills with CGST & SGST and keep billing even without internet.',
        bullets: [
          'Cash, UPI & card recording',
          'Split bills & part payments',
          '80mm / 58mm thermal & A4 print',
          'WhatsApp PDF (linked Windows PC)',
        ],
        diagram: (
          <svg viewBox="0 0 320 140" className="pm-diag-svg" aria-hidden="true">
            {/* Thermal Printer feeding out a long GST bill */}
            <g>
              <g className="pm-bill-print">
                <path
                  d="M22 10 L28 14 L34 10 L40 14 L46 10 L52 14 L58 10 L64 14 L70 10 L76 14 L82 10 L88 14 L94 10 L100 14 L106 10 V88 H22 Z"
                  fill="#FFFFFF"
                  stroke="#B8C8C8"
                  strokeWidth="1.4"
                />
                <line x1="32" y1="24" x2="96" y2="24" stroke="#CBD5D5" strokeWidth="2.2" />
                <line x1="32" y1="33" x2="86" y2="33" stroke="#CBD5D5" strokeWidth="2.2" />
                <text x="32" y="48" fontSize="12" fontWeight="600" fill="#4F5E5E">CGST</text>
                <text x="32" y="62" fontSize="12" fontWeight="600" fill="#4F5E5E">SGST</text>
                <text x="96" y="79" textAnchor="end" fontSize="13.5" fontWeight="700" fill="#0B4A4A">₹840</text>
              </g>
              <rect x="12" y="84" width="104" height="44" rx="8" fill="#0F5C5C" stroke="#0B4A4A" strokeWidth="1.6" />
              <rect x="20" y="84" width="88" height="6" rx="2" fill="#0B4A4A" />
              <circle cx="102" cy="100" r="3" fill="#9ADBD5" />
              <text x="64" y="114" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">GST Bill</text>
            </g>

            {/* Cash Notes */}
            <g>
              <rect x="134" y="18" width="76" height="36" rx="5" fill="#DCFCE7" stroke="#12752A" strokeWidth="1.5" />
              <rect x="130" y="14" width="76" height="36" rx="5" fill="#FFFFFF" stroke="#12752A" strokeWidth="1.5" />
              <circle cx="150" cy="32" r="9" fill="#DCFCE7" />
              <text x="150" y="36" textAnchor="middle" fontSize="12" fontWeight="700" fill="#12752A">₹</text>
              <text x="184" y="36" textAnchor="middle" fontSize="12" fontWeight="700" fill="#12752A">Cash</text>
            </g>

            {/* Payment Card */}
            <g>
              <rect x="130" y="60" width="78" height="40" rx="6" fill="#0B4A4A" />
              <rect x="138" y="69" width="14" height="10" rx="2" fill="#B5743C" />
              <text x="169" y="91" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">Card</text>
            </g>

            {/* Phone with decorative (non-scannable) UPI QR */}
            <g>
              <rect x="220" y="12" width="86" height="88" rx="10" fill="#FFFFFF" stroke="#0B4A4A" strokeWidth="1.8" />
              <path d="M220 22 C220 16.5 224.5 12 230 12 H296 C301.5 12 306 16.5 306 22 V28 H220 Z" fill="#0B4A4A" />
              <text x="263" y="24" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">UPI</text>
              {/* Decorative 3x3 mosaic (non-scannable) */}
              <rect x="245" y="36" width="10" height="10" rx="2" fill="#0F5C5C" />
              <rect x="258" y="36" width="10" height="10" rx="2" fill="#D5E6E5" />
              <rect x="271" y="36" width="10" height="10" rx="2" fill="#0F5C5C" />
              <rect x="245" y="49" width="10" height="10" rx="2" fill="#D5E6E5" />
              <rect x="258" y="49" width="10" height="10" rx="2" fill="#0F5C5C" />
              <rect x="271" y="49" width="10" height="10" rx="2" fill="#D5E6E5" />
              <rect x="245" y="62" width="10" height="10" rx="2" fill="#0F5C5C" />
              <rect x="258" y="62" width="10" height="10" rx="2" fill="#D5E6E5" />
              <rect x="271" y="62" width="10" height="10" rx="2" fill="#0F5C5C" />
              <text x="263" y="90" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0B4A4A">Scan &amp; Pay</text>
            </g>

            {/* Works offline chip */}
            <g>
              <rect x="150" y="106" width="142" height="24" rx="12" fill="#FFFFFF" stroke="#12752A" strokeWidth="1.4" />
              <circle cx="164" cy="118" r="4" fill="#12752A" />
              <text x="226" y="122" textAnchor="middle" fontSize="12" fontWeight="700" fill="#12752A">Works offline</text>
            </g>
          </svg>
        ),
      },
      {
        id: 'khata-loyalty',
        title: 'Khata, customers & loyalty',
        summary: 'Track customer credit, pending days, and repeat-visit offers in one place.',
        bullets: [
          'Customer Khata & pending days',
          'Payment reminders for dues',
          'Birthdays & anniversary offers',
          'Loyalty points, coupons & happy hours',
        ],
        diagram: (
          <svg viewBox="0 0 320 140" className="pm-diag-svg" aria-hidden="true">
            {/* Open Cloth-Bound Ledger Book with Page Depth, Ribbon Bookmark & Pen */}
            <g>
              {/* Bottom cover & page-edge thickness */}
              <rect x="10" y="24" width="154" height="106" rx="8" fill="#8C5527" />
              <rect x="12" y="22" width="150" height="102" rx="7" fill="#B5743C" />
              {/* Ribbon bookmark */}
              <path d="M56 122 V135 L61 131 L66 135 V122 Z" fill="#0F5C5C" />
              {/* Left & right open ruled pages */}
              <rect x="17" y="26" width="68" height="94" rx="3" fill="#FFFFFF" />
              <rect x="89" y="26" width="68" height="94" rx="3" fill="#FFFFFF" />
              {/* Center spine fold */}
              <rect x="84" y="26" width="6" height="94" fill="#E6ECEC" />
              <line x1="87" y1="24" x2="87" y2="122" stroke="#8C5527" strokeWidth="2" />
              {/* Ledger column rule */}
              <line x1="112" y1="32" x2="112" y2="116" stroke="#E3EAEA" strokeWidth="1.2" />

              <text x="51" y="43" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0B4A4A">Khata</text>
              {/* 3 Customer lines */}
              <line x1="25" y1="56" x2="77" y2="56" stroke="#CBD5D5" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="25" y1="72" x2="73" y2="72" stroke="#CBD5D5" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="25" y1="88" x2="77" y2="88" stroke="#B91C1C" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="95" y1="56" x2="147" y2="56" stroke="#CBD5D5" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="95" y1="72" x2="143" y2="72" stroke="#CBD5D5" strokeWidth="2.5" strokeLinecap="round" />
              <text x="123" y="94" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#B91C1C">₹2,400</text>
              <text x="123" y="110" textAnchor="middle" fontSize="12" fontWeight="600" fill="#4F5E5E">due</text>

              {/* Pen resting on book */}
              <g transform="rotate(-24 148 54)">
                <rect x="144" y="28" width="6" height="44" rx="2.5" fill="#0F5C5C" />
                <rect x="144" y="34" width="6" height="4" fill="#B5743C" />
                <polygon points="144,72 150,72 147,79" fill="#B5743C" />
              </g>
            </g>

            {/* Reminder message bubble leaving the book */}
            <g className="pm-remind-fly">
              <rect x="148" y="8" width="114" height="32" rx="11" fill="#FFFFFF" stroke="#0F5C5C" strokeWidth="1.6" />
              <path d="M160 40 L153 48 L170 40 Z" fill="#FFFFFF" stroke="#0F5C5C" strokeWidth="1.3" />
              <circle cx="168" cy="24" r="6" fill="#D5E6E5" />
              <path d="M165 24 L171 24 M168 21 L171 24 L168 27" fill="none" stroke="#0F5C5C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <text x="212" y="28" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0B4A4A">Remind</text>
            </g>

            {/* Loyalty Stamp Card + Gift Box with Bow + Notched Coupon */}
            <g>
              {/* Loyalty Stamp Card */}
              <rect x="176" y="50" width="132" height="46" rx="8" fill="#0B4A4A" />
              <text x="242" y="67" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">Loyalty</text>
              {[198, 224, 250, 276].map((cx, i) => (
                <g key={cx}>
                  <circle
                    cx={cx}
                    cy="82"
                    r="6.5"
                    fill={i < 3 ? '#9ADBD5' : '#0F5C5C'}
                    stroke="#9ADBD5"
                    strokeWidth="1.2"
                  />
                  {i < 3 && (
                    <path
                      d={`M${cx - 2.5} 82 L${cx - 0.5} 84 L${cx + 3} 80`}
                      fill="none"
                      stroke="#0B4A4A"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  )}
                </g>
              ))}

              {/* Gift Box with Sand Ribbon & Bow */}
              <g>
                <rect x="174" y="102" width="32" height="28" rx="4" fill="#0F5C5C" />
                <rect x="172" y="98" width="36" height="8" rx="3" fill="#157272" />
                <rect x="187" y="98" width="6" height="32" fill="#B5743C" />
                <path d="M190 98 C184 91, 179 95, 185 98 M190 98 C196 91, 201 95, 195 98" fill="none" stroke="#B5743C" strokeWidth="2.2" strokeLinecap="round" />
              </g>

              {/* Notched Coupon Ticket */}
              <g>
                <path
                  d="M214 102 H306 V112 A4 4 0 0 0 306 120 V130 H214 V120 A4 4 0 0 0 214 112 Z"
                  fill="#FFFFFF"
                  stroke="#B5743C"
                  strokeWidth="1.6"
                />
                <text x="260" y="120" textAnchor="middle" fontSize="12" fontWeight="700" fill="#101A1A">Coupon</text>
              </g>
            </g>
          </svg>
        ),
      },
      {
        id: 'bulk-tiffin',
        title: 'Bulk orders & tiffin service',
        summary: 'Handle party quotations alongside daily tiffin subscriptions cleanly.',
        bullets: [
          'Party & event quotes',
          'Advance payments & kitchen lists',
          'Tiffin customers & meal plans',
          'Separate Lunch & Dinner lists',
        ],
        diagram: (
          <svg viewBox="0 0 320 140" className="pm-diag-svg" aria-hidden="true">
            {/* Realistic 3-Tier Tiffin Dabba with Curved Handle, Domed Lid & Side Latches */}
            <g className="pm-tiffin-settle">
              {/* Top curved handle */}
              <path
                d="M52 24 C52 10, 90 10, 90 24"
                fill="none"
                stroke="#0B4A4A"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              {/* Side steel latch rods */}
              <path
                d="M31 36 V106 C31 110 34 112 38 112 M111 36 V106 C111 110 108 112 104 112"
                fill="none"
                stroke="#4F5E5E"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              {/* Side clasp clips */}
              <rect x="27" y="54" width="7" height="10" rx="2" fill="#0B4A4A" />
              <rect x="108" y="54" width="7" height="10" rx="2" fill="#0B4A4A" />
              <rect x="27" y="84" width="7" height="10" rx="2" fill="#0B4A4A" />
              <rect x="108" y="84" width="7" height="10" rx="2" fill="#0B4A4A" />

              {/* Domed lid */}
              <path
                d="M35 33 C35 24, 107 24, 107 33 Z"
                fill="#0B4A4A"
              />

              {/* Tier 1: Lunch 24 */}
              <rect x="34" y="33" width="74" height="26" rx="5" fill="#0F5C5C" stroke="#0B4A4A" strokeWidth="1.4" />
              <rect x="38" y="37" width="4" height="18" rx="2" fill="#5FB3AD" opacity="0.55" />
              <text x="72" y="50" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">Lunch 24</text>

              {/* Tier 2: Dinner 18 */}
              <rect x="34" y="62" width="74" height="26" rx="5" fill="#FFFFFF" stroke="#0F5C5C" strokeWidth="1.5" />
              <rect x="38" y="66" width="4" height="18" rx="2" fill="#D5E6E5" />
              <text x="72" y="79" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0B4A4A">Dinner 18</text>

              {/* Tier 3: Base Steel Tier */}
              <rect x="34" y="91" width="74" height="24" rx="6" fill="#E6ECEC" stroke="#0F5C5C" strokeWidth="1.5" />
              <rect x="38" y="95" width="4" height="16" rx="2" fill="#FFFFFF" />
              <text x="72" y="107" textAnchor="middle" fontSize="12" fontWeight="600" fill="#4F5E5E">Tiffin</text>
            </g>

            {/* Warm Sand Clipboard + White Paper Sheet + Serving Handi + Advance Paid Stamp */}
            <g>
              {/* Wooden/sand clipboard backing */}
              <rect x="136" y="16" width="170" height="114" rx="10" fill="#B5743C" stroke="#8C5527" strokeWidth="1.4" />
              {/* White quote sheet */}
              <rect x="144" y="24" width="154" height="98" rx="5" fill="#FFFFFF" />
              {/* Metallic teal top clip */}
              <rect x="196" y="10" width="50" height="16" rx="4" fill="#0B4A4A" />
              <circle cx="221" cy="16" r="2.5" fill="#9ADBD5" />

              <text x="221" y="42" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0B4A4A">Party Quote</text>

              {/* Detailed Serving Handi Pot with Lid, Knob & Steam */}
              <path d="M172 47 C170 43, 174 41, 172 38" fill="none" stroke="#5FB3AD" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M182 47 C180 43, 184 41, 182 38" fill="none" stroke="#5FB3AD" strokeWidth="1.5" strokeLinecap="round" />
              <circle cx="177" cy="52" r="3" fill="#B5743C" />
              <path d="M158 59 C158 52, 196 52, 196 59 Z" fill="#0F5C5C" />
              <path d="M156 61 H198 C198 83, 188 89, 177 89 C166 89, 156 83, 156 61 Z" fill="#D5E6E5" stroke="#0F5C5C" strokeWidth="1.6" />
              <path d="M151 64 H156 M198 64 H203" stroke="#0B4A4A" strokeWidth="2.6" strokeLinecap="round" />

              {/* Quote lines beside handi */}
              <line x1="214" y1="56" x2="288" y2="56" stroke="#CBD5D5" strokeWidth="2.6" strokeLinecap="round" />
              <line x1="214" y1="68" x2="280" y2="68" stroke="#CBD5D5" strokeWidth="2.6" strokeLinecap="round" />
              <line x1="214" y1="80" x2="268" y2="80" stroke="#CBD5D5" strokeWidth="2.6" strokeLinecap="round" />

              {/* Advance paid stamp */}
              <rect x="164" y="94" width="114" height="22" rx="6" fill="#DCFCE7" stroke="#12752A" strokeWidth="1.6" />
              <text x="221" y="109" textAnchor="middle" fontSize="12" fontWeight="700" fill="#12752A">Advance paid</text>
            </g>
          </svg>
        ),
      },
    ],
  },
  {
    id: 'closing-time',
    clock: '11:00 PM',
    shift: 'Closing Time',
    icon: Moon,
    heading: 'Before locking up for the night.',
    cards: [
      {
        id: 'reports-control',
        title: 'Reports & business control',
        summary: 'Review day-close cash, stock counts, and all 19 reports from one place.',
        bullets: [
          '19 reports in PDF & Excel',
          'Day-close cash & stock counting',
          'Staff access limits & activity history',
          'Two-step login protection',
        ],
        diagram: (
          <svg viewBox="0 0 320 140" className="pm-diag-svg" aria-hidden="true">
            {/* Rising Bar Chart Card */}
            <g>
              <rect x="10" y="14" width="114" height="112" rx="9" fill="#FFFFFF" stroke="#0F5C5C" strokeWidth="1.6" />
              <line x1="22" y1="42" x2="112" y2="42" stroke="#E3EAEA" strokeWidth="1.2" />
              <line x1="22" y1="68" x2="112" y2="68" stroke="#E3EAEA" strokeWidth="1.2" />
              <line x1="22" y1="94" x2="112" y2="94" stroke="#B8C8C8" strokeWidth="1.4" />
              <rect x="28" y="68" width="18" height="26" rx="3" fill="#D5E6E5" className="pm-bar-rise pm-pop--1" />
              <rect x="56" y="48" width="18" height="46" rx="3" fill="#0F5C5C" className="pm-bar-rise pm-pop--2" />
              <rect x="84" y="28" width="18" height="66" rx="3" fill="#12752A" className="pm-bar-rise pm-pop--3" />
              <text x="67" y="114" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0B4A4A">19 Reports</text>
            </g>

            {/* PDF & Excel Files */}
            <g>
              {/* PDF File */}
              <path d="M136 18 H178 L190 30 V82 H136 Z" fill="#FFFFFF" stroke="#B5743C" strokeWidth="1.6" />
              <path d="M178 18 V30 H190 Z" fill="#F4E7DA" stroke="#B5743C" strokeWidth="1.2" />
              <rect x="142" y="42" width="42" height="18" rx="4" fill="#B5743C" />
              <text x="163" y="55" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">PDF</text>
              <line x1="144" y1="69" x2="182" y2="69" stroke="#CBD5D5" strokeWidth="2.2" />

              {/* Excel File */}
              <path d="M168 48 H210 L222 60 V120 H168 Z" fill="#FFFFFF" stroke="#12752A" strokeWidth="1.6" />
              <path d="M210 48 V60 H222 Z" fill="#DCFCE7" stroke="#12752A" strokeWidth="1.2" />
              <rect x="174" y="72" width="42" height="18" rx="4" fill="#12752A" />
              <text x="195" y="85" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">Excel</text>
              <rect x="176" y="96" width="38" height="14" rx="2" fill="#F7F9F9" stroke="#CBD5D5" strokeWidth="1" />
              <line x1="195" y1="96" x2="195" y2="110" stroke="#CBD5D5" strokeWidth="1" />
              <line x1="176" y1="103" x2="214" y2="103" stroke="#CBD5D5" strokeWidth="1" />
            </g>

            {/* 2-Step Padlock */}
            <g>
              <rect x="234" y="22" width="76" height="104" rx="9" fill="#FFFFFF" stroke="#B8C8C8" strokeWidth="1.4" />
              <path d="M256 54 V42 C256 30, 288 30, 288 42 V54" fill="none" stroke="#0B4A4A" strokeWidth="4.2" strokeLinecap="round" />
              <rect x="246" y="53" width="52" height="42" rx="8" fill="#0F5C5C" stroke="#0B4A4A" strokeWidth="1.5" />
              <circle cx="272" cy="70" r="4.5" fill="#9ADBD5" />
              <path d="M270.5 73 L269.5 83 H274.5 L273.5 73 Z" fill="#9ADBD5" />
              <text x="272" y="114" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0B4A4A">2-Step</text>
            </g>
          </svg>
        ),
      },
      {
        id: 'multi-branch',
        title: 'Multi-branch management',
        summary: 'View all your outlets from one login while keeping each branch separate.',
        bullets: [
          'One login for all outlets',
          'Switch branches or view together',
          'Separate staff, stock & bills',
          'Staff access limits by job',
        ],
        diagram: (
          <svg viewBox="0 0 320 140" className="pm-diag-svg" aria-hidden="true">
            {/* Three Illustrated Shop Fronts */}
            {[
              { y: 10, name: 'Main', awning: '#0F5C5C' },
              { y: 52, name: 'City', awning: '#B5743C' },
              { y: 94, name: 'Café', awning: '#12752A' },
            ].map((s) => (
              <g key={s.name}>
                {/* Shop building */}
                <rect x="14" y={s.y + 8} width="96" height="28" rx="4" fill="#FFFFFF" stroke="#0F5C5C" strokeWidth="1.4" />
                {/* Awning */}
                <path
                  d={`M10 ${s.y + 10} L16 ${s.y} H108 L114 ${s.y + 10} Z`}
                  fill={s.awning}
                />
                {/* Door & Window */}
                <rect x="22" y={s.y + 16} width="12" height="20" rx="2" fill="#D5E6E5" stroke="#0F5C5C" strokeWidth="1" />
                <text x="70" y={s.y + 27} textAnchor="middle" fontSize="12" fontWeight="700" fill="#101A1A">{s.name}</text>
                {/* Flowing connection to owner's phone */}
                <path
                  d={`M114 ${s.y + 20} C146 ${s.y + 20}, 152 70, 186 70`}
                  fill="none"
                  stroke="#0F5C5C"
                  strokeWidth="1.8"
                  strokeDasharray="4 3"
                  className="pm-flow-once"
                />
              </g>
            ))}

            {/* One Owner's Phone */}
            <g>
              <rect x="190" y="14" width="116" height="112" rx="14" fill="#FFFFFF" stroke="#0B4A4A" strokeWidth="2.2" />
              <path d="M190 26 C190 19.4 195.4 14 202 14 H294 C300.6 14 306 19.4 306 26 V36 H190 Z" fill="#0B4A4A" />
              <text x="248" y="30" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">Owner</text>

              {/* Branch summary rows inside phone */}
              <rect x="200" y="44" width="96" height="20" rx="5" fill="#F7F9F9" stroke="#D5E0E0" strokeWidth="1" />
              <circle cx="211" cy="54" r="3.5" fill="#0F5C5C" />
              <text x="220" y="58" fontSize="12" fontWeight="600" fill="#101A1A">3 Shops</text>

              <rect x="200" y="70" width="96" height="20" rx="5" fill="#F7F9F9" stroke="#D5E0E0" strokeWidth="1" />
              <circle cx="211" cy="80" r="3.5" fill="#B5743C" />
              <text x="220" y="84" fontSize="12" fontWeight="600" fill="#101A1A">1 Login</text>

              <rect x="206" y="96" width="84" height="20" rx="10" fill="#0F5C5C" />
              <text x="248" y="110" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">All Live</text>
            </g>
          </svg>
        ),
      },
    ],
  },
];

export function Features() {
  const { hash } = useLocation();
  const pageRef = useRef(null);
  const shiftsRef = useRef(null);
  const timeFillRef = useRef(null);
  const stopsRef = useRef(null);
  const [activeShift, setActiveShift] = useState(0);

  useEffect(() => {
    document.title = 'Features | RestroRaj: How RestroRaj helps all day';
    const metaDesc = document.querySelector('meta[name="description"]');
    const previousDesc = metaDesc?.getAttribute('content') || '';
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Simple guide to RestroRaj features from morning setup to night closing: photo menu import, tables, QR ordering, kitchen slips, GST bills, khata, stock, staff, tiffin, 19 reports, and multi-branch.'
      );
    }
    return () => {
      if (metaDesc && previousDesc) {
        metaDesc.setAttribute('content', previousDesc);
      }
    };
  }, []);

  useEffect(() => {
    const key = hash.replace('#', '');
    if (!key) return;
    const timer = window.setTimeout(() => {
      document.getElementById(key)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 120);
    return () => window.clearTimeout(timer);
  }, [hash]);

  useEffect(() => {
    const shiftsWrap = shiftsRef.current;
    const timeFill = timeFillRef.current;
    if (!shiftsWrap || !timeFill) return undefined;

    let rafId = null;
    const updateTimeline = () => {
      rafId = null;
      const rect = shiftsWrap.getBoundingClientRect();
      const totalScrollable = Math.max(1, shiftsWrap.offsetHeight - window.innerHeight * 0.65);
      const passed = Math.max(0, 140 - rect.top);
      const pct = Math.min(100, Math.max(8, (passed / totalScrollable) * 100));
      timeFill.style.width = `${pct.toFixed(1)}%`;

      const anchorY = 220;
      let currentIdx = 0;
      FEATURE_SHIFTS.forEach((sh, idx) => {
        const el = document.getElementById(sh.id);
        if (el && el.getBoundingClientRect().top <= anchorY) {
          currentIdx = idx;
        }
      });
      setActiveShift(currentIdx);
    };

    const onScroll = () => {
      if (rafId == null) {
        rafId = window.requestAnimationFrame(updateTimeline);
      }
    };

    updateTimeline();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId != null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return undefined;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.utils.toArray('.pm-grid', root).forEach((grid) => {
          const cards = grid.querySelectorAll('.pm-card');
          gsap.from(cards, {
            y: 22,
            opacity: 0,
            duration: 0.5,
            stagger: 0.08,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: grid,
              start: 'top 86%',
              once: true,
            },
          });
        });
      }, root);
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  useEffect(() => {
    const root = pageRef.current;
    if (!root || typeof IntersectionObserver === 'undefined') return undefined;
    const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;
    if (!isTouch) return undefined;

    const cards = Array.from(root.querySelectorAll('.pm-card'));
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-inview');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );
    cards.forEach((card) => obs.observe(card));
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const container = stopsRef.current;
    if (!container) return;
    const activeEl = container.children[activeShift];
    if (!activeEl) return;
    const targetLeft =
      activeEl.offsetLeft - container.clientWidth / 2 + activeEl.offsetWidth / 2;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    container.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  }, [activeShift]);

  return (
    <div ref={pageRef} className="features-page">
      {/* Compact Hero */}
      <section className="section features-hero">
        <div className="container features-hero__inner">
          <h1>Built for every shift, from Morning to Closing.</h1>
          <p className="features-hero__desc">
            From opening in the morning to counting cash at night. Everything your staff needs, grouped by the four parts of your restaurant day.
          </p>
          <div className="features-hero__actions">
            <Button to="/demo" variant="primary" size="md">
              Book a free demo
            </Button>
            <Button href="#offline-vs-online" variant="secondary" size="md">
              Offline vs internet
            </Button>
          </div>
        </div>
      </section>

      {/* 4 Shift Sections + Scoped Sticky Day-Time Bar */}
      <div ref={shiftsRef} className="pm-page">
        <div className="pm-timebar" aria-label="Scroll-linked day timeline">
          <div className="container pm-timebar__inner">
            <div ref={stopsRef} className="pm-timebar__stops">
              {FEATURE_SHIFTS.map((sh, idx) => {
                const Icon = sh.icon;
                return (
                  <a
                    key={sh.id}
                    href={`#${sh.id}`}
                    className={`pm-timebar__stop ${idx === activeShift ? 'is-active' : idx < activeShift ? 'is-past' : ''}`}
                  >
                    <Icon size={13} aria-hidden="true" />
                    <strong>{sh.clock}</strong>
                    <span>{sh.shift}</span>
                  </a>
                );
              })}
            </div>
            <div className="pm-timebar__track" aria-hidden="true">
              <div ref={timeFillRef} className="pm-timebar__fill">
                <span className="pm-timebar__dot" />
              </div>
            </div>
          </div>
        </div>

        {FEATURE_SHIFTS.map((group) => {
          const Icon = group.icon;
          const isDeep = group.id === 'rush-hour';
          return (
            <section
              key={group.id}
              id={group.id}
              className={`section pm-shift${isDeep ? ' section--deep' : ''}`}
            >
              <div className="container">
                <div className="pm-shift__head">
                  <div className="pm-shift__title">
                    <span className="pm-shift__time">
                      <Icon size={14} aria-hidden="true" />
                      {group.clock} &middot; {group.shift}
                    </span>
                    <h2>{group.heading}</h2>
                  </div>
                </div>

                <div className="pm-grid">
                  {group.cards.map((card) => (
                    <article key={card.id} id={card.id} className="pm-card">
                      <div className="pm-card__diag">{card.diagram}</div>
                      <div className="pm-card__body">
                        <h3>{card.title}</h3>
                        <p className="pm-card__summary">{card.summary}</p>
                        <hr className="pm-card__rule" />
                        <ul className="pm-card__list">
                          {card.bullets.map((b) => (
                            <li key={b}>{b}</li>
                          ))}
                        </ul>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Compact Offline vs Online Reference */}
      <section className="section section--deep ft-offline-band" id="offline-vs-online">
        <div className="container">
          <div className="ft-offline-head">
            <span className="eyebrow">Internet Guide</span>
            <h2>What works offline vs. what needs internet.</h2>
          </div>

          <div className="ft-conn-table-wrap">
            <table className="ft-conn-table">
              <thead>
                <tr>
                  <th scope="col" className="ft-conn-th--off">
                    <span className="ft-conn-item">
                      <WifiOff size={15} aria-hidden="true" />
                      <span>Works without internet (daily work)</span>
                    </span>
                  </th>
                  <th scope="col" className="ft-conn-th--on">
                    <span className="ft-conn-item">
                      <Wifi size={15} aria-hidden="true" />
                      <span>Needs internet</span>
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><span className="ft-conn-item"><Check size={14} aria-hidden="true" /><span>Taking orders</span></span></td>
                  <td><span className="ft-conn-item"><Check size={14} aria-hidden="true" /><span>Guest QR ordering</span></span></td>
                </tr>
                <tr>
                  <td><span className="ft-conn-item"><Check size={14} aria-hidden="true" /><span>Making &amp; printing bills</span></span></td>
                  <td><span className="ft-conn-item"><Check size={14} aria-hidden="true" /><span>Joining tables &amp; table bookings</span></span></td>
                </tr>
                <tr>
                  <td><span className="ft-conn-item"><Check size={14} aria-hidden="true" /><span>Taking payments</span></span></td>
                  <td><span className="ft-conn-item"><Check size={14} aria-hidden="true" /><span>Part payments</span></span></td>
                </tr>
                <tr>
                  <td><span className="ft-conn-item"><Check size={14} aria-hidden="true" /><span>Customer Khata entries</span></span></td>
                  <td><span className="ft-conn-item"><Check size={14} aria-hidden="true" /><span>Staff shifts &amp; night close</span></span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Free Demo"
        title="See RestroRaj with your own menu."
        description="Send us a photo of your menu and we will show you how it works."
      />
    </div>
  );
}
