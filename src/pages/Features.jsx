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
import { Button } from '../components/Button';
import { CTASection } from '../components/CTASection';
import './Features.css';

gsap.registerPlugin(ScrollTrigger);

const FEATURE_SHIFTS = [
  {
    id: 'morning-setup',
    clock: '7:00 AM',
    shift: '01 · Morning Setup',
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
            <rect x="14" y="20" width="66" height="84" rx="5" fill="#F1F4F4" stroke="#CBD5D5" strokeWidth="1.5" />
            <rect x="24" y="30" width="32" height="4" rx="2" fill="#0F5C5C" />
            <line x1="24" y1="44" x2="68" y2="44" stroke="#CBD5D5" strokeWidth="2" />
            <line x1="24" y1="54" x2="62" y2="54" stroke="#CBD5D5" strokeWidth="2" />
            <line x1="24" y1="64" x2="66" y2="64" stroke="#CBD5D5" strokeWidth="2" />
            <text x="47" y="92" textAnchor="middle" fontSize="8" fontWeight="700" fill="#4F5E5E">MENU</text>

            {/* Camera snapping the menu */}
            <rect x="100" y="38" width="54" height="38" rx="7" fill="#0F5C5C" stroke="#0B4A4A" strokeWidth="1.5" />
            <rect x="114" y="32" width="18" height="7" rx="2" fill="#0B4A4A" />
            <circle cx="127" cy="57" r="11" fill="#FBFCFC" stroke="#9ADBD5" strokeWidth="2" />
            <circle cx="127" cy="57" r="5" fill="#0B4A4A" />
            <circle cx="144" cy="46" r="2.5" fill="#9ADBD5" />
            <path d="M84 57 H98 M158 57 H194" stroke="#0F5C5C" strokeWidth="1.6" strokeDasharray="4 3" className="pm-flow" />

            {/* Digital Menu List on Phone */}
            <rect x="198" y="16" width="106" height="92" rx="10" fill="#FBFCFC" stroke="#0F5C5C" strokeWidth="1.8" />
            <rect x="198" y="16" width="106" height="20" rx="10" fill="#0B4A4A" />
            <text x="251" y="29" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#FBFCFC">Menu List</text>
            <rect x="208" y="44" width="86" height="16" rx="4" fill="#F1F4F4" />
            <circle cx="216" cy="52" r="3" fill="#12752A" />
            <text x="224" y="55" fontSize="8" fontWeight="600" fill="#101A1A">Paneer Tikka</text>
            <rect x="208" y="65" width="86" height="16" rx="4" fill="#F1F4F4" />
            <circle cx="216" cy="73" r="3" fill="#12752A" />
            <text x="224" y="76" fontSize="8" fontWeight="600" fill="#101A1A">Dal Tadka · Jain</text>
            <rect x="220" y="87" width="62" height="14" rx="7" fill="#12752A" />
            <text x="251" y="97" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#FBFCFC">Saved</text>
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
            {/* Cooking Plate */}
            <circle cx="52" cy="56" r="28" fill="#F1F4F4" stroke="#0F5C5C" strokeWidth="1.6" />
            <circle cx="52" cy="56" r="18" fill="#D5E6E5" />
            <text x="52" y="59" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0B4A4A">1 Dish</text>
            <text x="52" y="99" textAnchor="middle" fontSize="8" fontWeight="600" fill="#4F5E5E">Sold</text>

            <path d="M84 56 H112" stroke="#B5743C" strokeWidth="1.6" strokeDasharray="4 3" className="pm-flow" />

            {/* Measuring Pantry Jar */}
            <rect x="116" y="26" width="56" height="66" rx="7" fill="#FBFCFC" stroke="#0F5C5C" strokeWidth="1.5" />
            <rect x="124" y="18" width="40" height="8" rx="3" fill="#0B4A4A" />
            <rect x="122" y="56" width="44" height="30" rx="4" fill="#D5E6E5" />
            <path d="M144 34 V49 M139 44 L144 50 L149 44" fill="none" stroke="#A84300" strokeWidth="1.8" strokeLinecap="round" />
            <text x="144" y="74" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#0F5C5C">1.8 kg</text>
            <text x="144" y="106" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#A84300">Low Alert</text>

            <path d="M176 56 H204" stroke="#0F5C5C" strokeWidth="1.6" strokeDasharray="4 3" className="pm-flow" />

            {/* Supplier Paper Bill */}
            <path d="M210 22 H296 V98 L288 93 L280 98 L272 93 L264 98 L256 93 L248 98 L240 93 L232 98 L224 93 L210 98 Z" fill="#F1F4F4" stroke="#CBD5D5" strokeWidth="1.5" />
            <text x="253" y="42" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0F5C5C">SUPPLIER BILL</text>
            <line x1="224" y1="54" x2="282" y2="54" stroke="#CBD5D5" strokeWidth="2" />
            <line x1="224" y1="64" x2="274" y2="64" stroke="#CBD5D5" strokeWidth="2" />
            <rect x="226" y="73" width="54" height="14" rx="7" fill="#12752A" />
            <text x="253" y="83" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#FBFCFC">Synced</text>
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
            {/* Shift Clock */}
            <circle cx="48" cy="56" r="26" fill="#FBFCFC" stroke="#0F5C5C" strokeWidth="1.8" />
            <circle cx="48" cy="56" r="2.2" fill="#0B4A4A" />
            <line x1="48" y1="56" x2="48" y2="41" stroke="#0B4A4A" strokeWidth="2" strokeLinecap="round" className="pm-clock-hour" />
            <line x1="48" y1="56" x2="62" y2="56" stroke="#12752A" strokeWidth="2" strokeLinecap="round" className="pm-clock-min" />
            <text x="48" y="98" textAnchor="middle" fontSize="8" fontWeight="700" fill="#4F5E5E">Shifts</text>

            {/* Staff ID Badges */}
            {[104, 154].map((x, idx) => (
              <g key={x}>
                <rect x={x} y="26" width="42" height="58" rx="6" fill="#F1F4F4" stroke="#CBD5D5" strokeWidth="1.5" />
                <circle cx={x + 21} cy="44" r="8" fill="#0F5C5C" />
                <path d={`M${x + 11} 62 C${x + 11} 53 ${x + 31} 53 ${x + 31} 62 Z`} fill="#5FB3AD" />
                <circle cx={x + 34} cy="75" r="7" fill="#12752A" />
                <path d={`M${x + 31} 75 L${x + 33} 77 L${x + 37} 73`} fill="none" stroke="#FBFCFC" strokeWidth="1.4" strokeLinecap="round" />
                <text x={x + 21} y="98" textAnchor="middle" fontSize="7.5" fontWeight="600" fill="#4F5E5E">
                  {idx === 0 ? 'Helper 1' : 'Helper 2'}
                </text>
              </g>
            ))}

            {/* Salary Envelope */}
            <rect x="218" y="28" width="84" height="56" rx="7" fill="#0F5C5C" stroke="#0B4A4A" strokeWidth="1.6" />
            <path d="M218 34 L260 58 L302 34" fill="none" stroke="#9ADBD5" strokeWidth="1.6" />
            <text x="260" y="73" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FBFCFC">₹ Payslip</text>
            <text x="260" y="98" textAnchor="middle" fontSize="8" fontWeight="700" fill="#0F5C5C">Attendance + Pay</text>
          </svg>
        ),
      },
    ],
  },
  {
    id: 'rush-hour',
    clock: '1:00 PM',
    shift: '02 · Busy Hours',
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
          <svg viewBox="0 0 320 124" className="pm-diag-svg" aria-hidden="true">
            {/* Dining Table 1 (Free) */}
            <rect x="20" y="24" width="46" height="34" rx="6" fill="#F1F4F4" stroke="#CBD5D5" strokeWidth="1.5" />
            <rect x="31" y="16" width="24" height="5" rx="2" fill="#CBD5D5" />
            <rect x="31" y="61" width="24" height="5" rx="2" fill="#CBD5D5" />
            <text x="43" y="45" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#4F5E5E">T1 Free</text>

            {/* Dining Table 4 (Merged/Eating) */}
            <rect x="86" y="22" width="94" height="38" rx="8" fill="#0F5C5C" stroke="#12752A" strokeWidth="1.6" />
            <rect x="102" y="14" width="22" height="5" rx="2" fill="#5FB3AD" />
            <rect x="142" y="14" width="22" height="5" rx="2" fill="#5FB3AD" />
            <rect x="102" y="63" width="22" height="5" rx="2" fill="#5FB3AD" />
            <rect x="142" y="63" width="22" height="5" rx="2" fill="#5FB3AD" />
            <text x="133" y="45" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FBFCFC">T2+T3 Merged</text>

            {/* QSR Token Card + Delivery Box */}
            <rect x="204" y="20" width="98" height="44" rx="8" fill="#D5E6E5" stroke="#0F5C5C" strokeWidth="1.5" />
            <text x="253" y="39" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0F5C5C">Token #14</text>
            <text x="253" y="54" textAnchor="middle" fontSize="8" fontWeight="600" fill="#101A1A">Takeaway · Delivery</text>

            <text x="160" y="96" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#4F5E5E">
              Dine-in tables, merge/split with Undo &amp; counter tokens
            </text>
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
          <svg viewBox="0 0 320 124" className="pm-diag-svg" aria-hidden="true">
            {/* Table QR Stand */}
            <rect x="18" y="22" width="54" height="68" rx="6" fill="#FBFCFC" stroke="#0F5C5C" strokeWidth="1.6" />
            <path d="M12 90 H78" stroke="#0B4A4A" strokeWidth="3" strokeLinecap="round" />
            <rect x="28" y="32" width="12" height="12" fill="none" stroke="#101A1A" strokeWidth="2" />
            <rect x="48" y="32" width="12" height="12" fill="none" stroke="#101A1A" strokeWidth="2" />
            <rect x="28" y="52" width="12" height="12" fill="none" stroke="#101A1A" strokeWidth="2" />
            <text x="45" y="80" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#0F5C5C">QR T4</text>

            <path d="M78 56 H106" stroke="#0F5C5C" strokeWidth="1.5" strokeDasharray="3 3" className="pm-flow" />

            {/* Guest Phone (Browser) */}
            <rect x="110" y="20" width="58" height="74" rx="8" fill="#F1F4F4" stroke="#0F5C5C" strokeWidth="1.5" />
            <text x="139" y="42" textAnchor="middle" fontSize="8" fontWeight="700" fill="#0B4A4A">Browser</text>
            <rect x="118" y="50" width="42" height="12" rx="3" fill="#D5E6E5" />
            <text x="139" y="59" textAnchor="middle" fontSize="7" fontWeight="700" fill="#0F5C5C">No App</text>
            <rect x="118" y="68" width="42" height="14" rx="4" fill="#0F5C5C" />
            <text x="139" y="78" textAnchor="middle" fontSize="7" fontWeight="700" fill="#FBFCFC">Order</text>

            <path d="M174 56 H202" stroke="#0F5C5C" strokeWidth="1.5" strokeDasharray="3 3" className="pm-flow" />

            {/* Helper Phone OK -> Kitchen */}
            <rect x="206" y="24" width="96" height="66" rx="8" fill="#0F5C5C" stroke="#12752A" strokeWidth="1.6" className="pm-check-pulse" />
            <text x="254" y="48" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FBFCFC">Waiter OK</text>
            <text x="254" y="65" textAnchor="middle" fontSize="8.5" fill="#9ADBD5">Then to Kitchen</text>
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
          <svg viewBox="0 0 320 124" className="pm-diag-svg" aria-hidden="true">
            {/* Thermal KOT Printer */}
            <rect x="16" y="42" width="66" height="44" rx="7" fill="#0F5C5C" stroke="#0B4A4A" strokeWidth="1.5" />
            <path d="M26 22 H72 V42 H26 Z" fill="#FBFCFC" stroke="#CBD5D5" strokeWidth="1.4" />
            <text x="49" y="35" textAnchor="middle" fontSize="8" fontWeight="700" fill="#0F5C5C">KOT #4</text>
            <text x="49" y="68" textAnchor="middle" fontSize="8" fontWeight="700" fill="#9ADBD5">PRINTER</text>

            <path d="M88 60 H112" stroke="#0F5C5C" strokeWidth="1.5" strokeDasharray="3 3" className="pm-flow" />

            {/* Kitchen Screen with Wait Time Colours */}
            <rect x="116" y="18" width="188" height="86" rx="9" fill="#FBFCFC" stroke="#0F5C5C" strokeWidth="1.6" />
            <rect x="126" y="28" width="52" height="40" rx="5" fill="#F1F4F4" stroke="#12752A" strokeWidth="1.5" />
            <text x="152" y="45" textAnchor="middle" fontSize="9" fontWeight="700" fill="#101A1A">T2 · 4m</text>
            <text x="152" y="59" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#12752A">Fresh</text>

            <rect x="184" y="28" width="52" height="40" rx="5" fill="#F1F4F4" stroke="#A84300" strokeWidth="1.5" />
            <text x="210" y="45" textAnchor="middle" fontSize="9" fontWeight="700" fill="#101A1A">T4 · 11m</text>
            <text x="210" y="59" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#A84300">Cooking</text>

            <rect x="242" y="28" width="52" height="40" rx="5" fill="#F1F4F4" stroke="#A51B1B" strokeWidth="1.5" />
            <text x="268" y="45" textAnchor="middle" fontSize="9" fontWeight="700" fill="#101A1A">T7 · 18m</text>
            <text x="268" y="59" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#A51B1B">Urgent</text>

            <text x="210" y="90" textAnchor="middle" fontSize="8" fontWeight="600" fill="#0F5C5C">
              Still to cook: 4 Naan · 2 Paneer
            </text>
          </svg>
        ),
      },
    ],
  },
  {
    id: 'billing-regulars',
    clock: '7:00 PM',
    shift: '03 · Bills & Regulars',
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
          <svg viewBox="0 0 320 124" className="pm-diag-svg" aria-hidden="true">
            {/* Thermal Bill Printer */}
            <rect x="20" y="54" width="84" height="44" rx="8" fill="#0F5C5C" stroke="#0B4A4A" strokeWidth="1.5" />
            <path d="M34 18 H90 V54 H34 Z" fill="#FBFCFC" stroke="#CBD5D5" strokeWidth="1.4" />
            <text x="62" y="33" textAnchor="middle" fontSize="8" fontWeight="700" fill="#0F5C5C">GST BILL</text>
            <text x="62" y="46" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#101A1A">₹840</text>
            <text x="62" y="80" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#9ADBD5">80mm / 58mm</text>

            <path d="M110 62 H138" stroke="#0F5C5C" strokeWidth="1.5" strokeDasharray="3 3" className="pm-flow" />

            {/* Cash Note + UPI Phone */}
            <rect x="142" y="32" width="70" height="42" rx="6" fill="#D5E6E5" stroke="#12752A" strokeWidth="1.5" />
            <text x="177" y="56" textAnchor="middle" fontSize="11" fontWeight="700" fill="#12752A">₹ Cash</text>
            <rect x="226" y="22" width="74" height="72" rx="8" fill="#FBFCFC" stroke="#0F5C5C" strokeWidth="1.5" />
            <text x="263" y="44" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0F5C5C">UPI / Card</text>
            <rect x="238" y="54" width="50" height="14" rx="7" fill="#12752A" />
            <text x="263" y="64" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#FBFCFC">Offline OK</text>
            <text x="263" y="84" textAnchor="middle" fontSize="7" fill="#4F5E5E">WhatsApp PDF</text>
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
          <svg viewBox="0 0 320 124" className="pm-diag-svg" aria-hidden="true">
            {/* Khata Book */}
            <rect x="18" y="22" width="84" height="76" rx="6" fill="#FBFCFC" stroke="#A84300" strokeWidth="1.5" />
            <rect x="18" y="22" width="10" height="76" rx="3" fill="#A84300" />
            <text x="64" y="46" textAnchor="middle" fontSize="9" fontWeight="700" fill="#101A1A">Khata</text>
            <text x="64" y="64" textAnchor="middle" fontSize="10" fontWeight="700" fill="#A84300">₹2,400</text>
            <text x="64" y="80" textAnchor="middle" fontSize="7.5" fill="#4F5E5E">34 days due</text>

            {/* Reminder Bubble */}
            <rect x="116" y="34" width="80" height="48" rx="10" fill="#D5E6E5" stroke="#0F5C5C" strokeWidth="1.4" />
            <text x="156" y="55" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0F5C5C">Reminder</text>
            <text x="156" y="69" textAnchor="middle" fontSize="7.5" fill="#101A1A">WhatsApp</text>

            {/* Loyalty Gift Card */}
            <rect x="210" y="24" width="92" height="72" rx="8" fill="#0F5C5C" stroke="#12752A" strokeWidth="1.5" className="pm-check-pulse" />
            <text x="256" y="48" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FBFCFC">Loyalty +50</text>
            <text x="256" y="66" textAnchor="middle" fontSize="8" fill="#9ADBD5">Birthday Offer</text>
            <text x="256" y="81" textAnchor="middle" fontSize="7.5" fill="#9ADBD5">Coupons</text>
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
          <svg viewBox="0 0 320 124" className="pm-diag-svg" aria-hidden="true">
            {/* 3-Tier Tiffin Dabba */}
            <path d="M50 22 H92 M50 22 V34 M92 22 V34" stroke="#0B4A4A" strokeWidth="2.2" strokeLinecap="round" />
            <rect x="44" y="34" width="54" height="18" rx="4" fill="#0F5C5C" />
            <text x="71" y="46" textAnchor="middle" fontSize="8" fontWeight="700" fill="#FBFCFC">Lunch · 24</text>
            <rect x="44" y="54" width="54" height="18" rx="4" fill="#D5E6E5" stroke="#0F5C5C" strokeWidth="1.2" />
            <text x="71" y="66" textAnchor="middle" fontSize="8" fontWeight="700" fill="#0F5C5C">Dinner · 18</text>
            <rect x="44" y="74" width="54" height="16" rx="4" fill="#F1F4F4" stroke="#CBD5D5" strokeWidth="1.2" />
            <text x="71" y="85" textAnchor="middle" fontSize="7.5" fontWeight="600" fill="#4F5E5E">Plans</text>

            <path d="M108 60 H148" stroke="#0F5C5C" strokeWidth="1.5" strokeDasharray="4 3" className="pm-flow" />

            {/* Catering Clipboard */}
            <rect x="156" y="20" width="136" height="82" rx="8" fill="#FBFCFC" stroke="#12752A" strokeWidth="1.6" />
            <rect x="200" y="14" width="48" height="12" rx="4" fill="#0B4A4A" />
            <text x="224" y="46" textAnchor="middle" fontSize="10" fontWeight="700" fill="#101A1A">Party &amp; Event Quote</text>
            <text x="224" y="64" textAnchor="middle" fontSize="8.5" fill="#4F5E5E">120 Plates · Kitchen List</text>
            <rect x="184" y="74" width="80" height="16" rx="8" fill="#12752A" />
            <text x="224" y="85" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#FBFCFC">Advance Paid</text>
          </svg>
        ),
      },
    ],
  },
  {
    id: 'closing-time',
    clock: '11:00 PM',
    shift: '04 · Closing Time',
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
          <svg viewBox="0 0 320 124" className="pm-diag-svg" aria-hidden="true">
            {/* Actual Open Cash Drawer */}
            <rect x="16" y="28" width="88" height="18" rx="3" fill="#0B4A4A" />
            <polygon points="16,46 104,46 110,82 10,82" fill="#E6EBEB" stroke="#0F5C5C" strokeWidth="1.5" />
            {/* Note compartments with ₹ */}
            <rect x="20" y="50" width="24" height="16" rx="2" fill="#D5E6E5" stroke="#0F5C5C" strokeWidth="1" />
            <text x="32" y="61" textAnchor="middle" fontSize="8" fontWeight="700" fill="#12752A">₹</text>
            <rect x="48" y="50" width="24" height="16" rx="2" fill="#D5E6E5" stroke="#0F5C5C" strokeWidth="1" />
            <text x="60" y="61" textAnchor="middle" fontSize="8" fontWeight="700" fill="#12752A">₹</text>
            <rect x="76" y="50" width="24" height="16" rx="2" fill="#D5E6E5" stroke="#0F5C5C" strokeWidth="1" />
            <text x="88" y="61" textAnchor="middle" fontSize="8" fontWeight="700" fill="#12752A">₹</text>
            {/* Coin tray & front handle */}
            <rect x="22" y="70" width="18" height="8" rx="2" fill="#CBD5D5" />
            <rect x="44" y="70" width="18" height="8" rx="2" fill="#CBD5D5" />
            <rect x="66" y="70" width="32" height="8" rx="2" fill="#CBD5D5" />
            <rect x="10" y="82" width="100" height="10" rx="2" fill="#0F5C5C" />
            <rect x="48" y="85" width="24" height="4" rx="2" fill="#9ADBD5" />
            <text x="60" y="104" textAnchor="middle" fontSize="7.5" fontWeight="600" fill="#4F5E5E">Night Check</text>

            {/* 19 Reports Chart Folder */}
            <rect x="118" y="24" width="88" height="68" rx="7" fill="#FBFCFC" stroke="#0F5C5C" strokeWidth="1.5" />
            <rect x="132" y="56" width="12" height="22" rx="2" fill="#D5E6E5" />
            <rect x="150" y="44" width="12" height="34" rx="2" fill="#0F5C5C" />
            <rect x="168" y="34" width="12" height="44" rx="2" fill="#12752A" />
            <text x="162" y="103" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#0F5C5C">19 PDF / Excel</text>

            {/* Actual Padlock */}
            <path d="M244 48 V36 C244 24 276 24 276 36 V48" fill="none" stroke="#0B4A4A" strokeWidth="4.5" strokeLinecap="round" />
            <rect x="234" y="47" width="52" height="40" rx="8" fill="#0F5C5C" stroke="#0B4A4A" strokeWidth="1.6" />
            <circle cx="260" cy="63" r="4.5" fill="#9ADBD5" />
            <path d="M258.5 66 L257.5 76 H262.5 L261.5 66 Z" fill="#9ADBD5" />
            <text x="260" y="103" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#0F5C5C">2-Step Lock</text>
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
          <svg viewBox="0 0 320 124" className="pm-diag-svg" aria-hidden="true">
            {/* 3 Storefronts */}
            {[
              { y: 18, name: 'Main Shop' },
              { y: 50, name: 'City Shop' },
              { y: 82, name: 'Station Café' },
            ].map((s) => (
              <g key={s.name}>
                <rect x="18" y={s.y} width="88" height="24" rx="5" fill="#F1F4F4" stroke="#0F5C5C" strokeWidth="1.4" />
                <text x="62" y={s.y + 15} textAnchor="middle" fontSize="8" fontWeight="700" fill="#0F5C5C">{s.name}</text>
                <path d={`M106 ${s.y + 12} L172 60`} stroke="#0F5C5C" strokeWidth="1.3" strokeDasharray="3 3" className="pm-flow" />
              </g>
            ))}

            {/* Owner Laptop */}
            <rect x="176" y="26" width="124" height="64" rx="8" fill="#0F5C5C" stroke="#0B4A4A" strokeWidth="1.6" className="pm-check-pulse" />
            <rect x="166" y="90" width="144" height="8" rx="4" fill="#0B4A4A" />
            <text x="238" y="54" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#FBFCFC">1 Owner Login</text>
            <text x="238" y="72" textAnchor="middle" fontSize="8" fill="#9ADBD5">All Branches Together</text>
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
                    <span>{sh.shift.split('·')[1].trim()}</span>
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
          return (
            <section key={group.id} id={group.id} className="section pm-shift">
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
      <section className="section ft-offline-band" id="offline-vs-online">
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
