# Victorian Pinterest Portfolio — Next.js

15 interfaces: Home (hero, about, services, projects, skills, journey, testimonials, journal, FAQ, contact, footer),
Project detail (6 pages), Blog post (3 pages), Thank you, 404.

## Run
    npm install
    npm run dev        # http://localhost:3000
    npm run build      # static site is written to /out
    npm start          # preview /out locally

The ready-made build is already inside the `out/` folder. Upload its contents to the ROOT of any static host
(Netlify, Vercel, GitHub Pages with a custom domain, shared hosting).

## Edit
- All text, names and image paths: `lib/content.js` (put images in `public/images`, use "/images/photo.jpg").
- Colors and fonts: top of `app/globals.css`.
- Animations: `components/Ui.jsx`, `components/Ornaments.jsx`, `components/Sections.jsx` (Framer Motion).
  Animations respect the visitor’s "reduce motion" setting.
- Contact form: currently goes straight to /thank-you. To receive messages, connect a service such as Formspree
  inside `Contact()` in `components/Sections.jsx`.
