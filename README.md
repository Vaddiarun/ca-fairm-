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
npm run preview    # check the production build locally
```

## Deploy to Vercel
The project is ready for Vercel (`vercel.json` sets the build, output folder, caching and security headers).

**Option A: from GitHub (recommended, auto-deploys on every push)**
1. Push this folder to a GitHub repository.
2. On vercel.com, click **Add New → Project** and import the repository.
3. Vercel detects **Vite** automatically. Leave the settings as they are.
4. Click **Deploy**.

**Option B: from your computer**
```bash
npm i -g vercel
vercel            # first time: log in and link the project
vercel --prod     # deploy to production
```

**Custom domain:** in Vercel go to Project → Settings → Domains, add `jskacpl.com` and `www.jskacpl.com`, then add the DNS records Vercel shows at your domain registrar.
If you use a different domain, update it in `index.html` (canonical / og:url), `public/robots.txt` and `public/sitemap.xml`.

**Consultation chat emails:** already set up. The robot's booking chat sends requests to `hr@jskacpl.com` through Web3Forms using the access key in `src/data/site.js` (a public key, safe in browser code). To change it, edit that key or set `VITE_WEB3FORMS_KEY` in Vercel.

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
