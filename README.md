# JSK Associates Consulting — Website

React + Vite + Tailwind CSS (v4) company website.

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
```

## Build for production
```bash
npm run build      # outputs static files to /dist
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
