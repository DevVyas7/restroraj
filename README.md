# RestroRaj Marketing Website

Marketing website for **RestroRaj** — restaurant billing (POS) and back-office software by **DeepQuantica**. Built with React 19, Vite, React Router, GSAP, and plain CSS.

## Run Locally

```bash
npm install
npm run dev
```

Starts the development server at `http://localhost:5173`.

## Build & Preview

```bash
npm run build
npm run preview
```

Production static assets are output to `dist/`.

## Deploy

The site is a static SPA ready for **Vercel** (configured via `vercel.json` with `/(.*) -> /index.html` rewrites). Connect the repository in Vercel with build command `npm run build` and output directory `dist`.

## Pending

- **Demo form delivery:** Live lead destination (`[EMAIL OR SHEET]`) is not connected yet; valid submissions show an honest notice that no enquiry was sent.
- **Privacy policy:** `/privacy` is a draft placeholder pending final owner and legal approval.

© 2027 DeepQuantica. All rights reserved.
