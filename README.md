# JSK Associates Consulting — Website

React + Vite + Tailwind CSS (v4) company website.

## Project structure
One React app (React 19 + Tailwind 4 + React Router) serves both parts of the domain:

| Address | Code | What it is |
|---|---|---|
| `/` | `src/JskHome.jsx`, `src/components/` | Main JSK website |
| `/ca-firm` | `src/ca/` | JSK CA & Tax Services (plans, service pages, Razorpay, admin dashboard) |

- The CA site is opened from the **CA & Tax** button in the menu (and the footer link); it has a home icon back to JSK.
- CA admin login: `/ca-firm/admin/login`. Old CA links (`/services/...`, `/admin/...`) redirect automatically.
- CA images live in `public/ca-firm/`. CA-only styles are in `src/ca/ca.css`; its colours (navy, brand, teal, gold) and font are in `src/index.css`.

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173  (JSK)  and  http://localhost:5173/ca-firm  (CA & Tax)
```

## Build for production
```bash
npm run build      # builds the whole site into /dist
```
Upload the contents of `dist/` to any static host (Vercel, Netlify, Hostinger, Firebase, GCP bucket).
On Vercel/Netlify: framework "Vite", build command `npm run build`, output folder `dist`.

## Editing content
All text, services, projects, contact details and leadership live in **`src/data/site.js`**.
Search for `TODO` to find items to confirm (GoHomeyy description, enquiry phone number).

## Contact form
Currently opens the visitor's email app with the enquiry pre-filled (no backend needed).
To receive submissions directly, connect Formspree / EmailJS / your own API in `src/components/Contact.jsx`.

## Structure
```
src/
  data/site.js          ← all content
  components/           ← Navbar, Hero, Services, Work, Process, WhyUs, About, Contact, Footer
  index.css             ← Tailwind theme (brand colors, fonts)
```
