# RestroRaj Marketing Website

Marketing website for **RestroRaj** — restaurant billing (POS) and back-office software developed by **DeepQuantica**.

## Technology Stack

- **React 19** (JavaScript)
- **Vite 8**
- **React Router DOM 7**
- **GSAP + ScrollTrigger** (animations with `prefers-reduced-motion` support)
- **Lucide React** (icons)
- **Plain CSS3** (custom design tokens, no Tailwind or Bootstrap)
- **Geist** (Google Fonts, weights 400–700)

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
npm install
```

### Local Development

```bash
npm run dev
```

The development server starts at `http://localhost:5173`.

### Production Build

```bash
npm run build
```

Built output is generated in `dist/`. To preview the production build locally:

```bash
npm run preview
```

## Website Routes (13 Total)

| Route | Page | Description |
| --- | --- | --- |
| `/` | Home | Product overview, live POS hero, 10 interactive showcases, core modules, industries, FAQ |
| `/features` | Features | Detailed 11-group module reference with sticky jump nav and offline vs online matrix |
| `/restaurants` | Restaurants | Full-service dine-in landing page (tables, KOT, merge/split, reservations, QR menu) |
| `/cafes` | Cafés | Café landing page (fast counter orders, sizes/add-ons, loyalty points, coupons) |
| `/qsr` | QSR & Food Courts | Counter orders with tokens, counter QR ordering, takeaway by table number |
| `/tiffin` | Tiffin Services | Tiffin customers, plans, separate lunch/dinner lists, delivery charges, khata |
| `/multi-branch` | Multi-Branch | One login across outlets, separate staff/stock/bills, job-based permissions |
| `/demo` | Contact / Demo | Validated enquiry form UI (unconfigured lead destination) & contact placeholders |
| `/pricing` | Pricing | Plans & pricing awaiting owner confirmation (no fabricated prices) |
| `/download` | Download | Platform availability status for Windows, Android, iOS, macOS, and Web |
| `/privacy` | Privacy Policy | Draft placeholder pending owner and legal approval |
| `/terms` | Terms & Conditions | Draft placeholder pending owner and legal approval |
| `/refunds` | Refund Policy | Draft placeholder pending owner and legal approval |

## Important Notes

- **Sample / illustrative data:** Interactive UI previews across the site use hardcoded sample data for demonstration only and are not connected to a live backend or payment gateway.
- **Pending:** Demo form delivery (`[EMAIL OR SHEET]` destination is not connected yet; valid submissions show an honest notice that no enquiry was sent) and final owner/legal approval of the Privacy Policy (`/privacy`).
- **Pending owner-provided items:** Official logo SVGs and social card (`public/logo/`), domain name, phone/WhatsApp number, email, office address, confirmed plans and pricing, trial length, published platform download links, real product screenshots, and owner/legal approval of the Privacy Policy, Terms & Conditions, and Refund Policy drafts.
- **Product restrictions:** Avoid claiming GST compliance/e-invoicing/return filing, Swiggy/Zomato integrations, payment gateway integrations, unconfirmed prices, ratings, testimonials, or download links.

## License / Ownership

© 2027 DeepQuantica. All rights reserved.
