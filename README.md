# Aiman Ali – Portfolio (React + Vite + Tailwind CSS)
    npm install
    npm run dev      # local preview
    npm run build    # production build in /dist
- Contact details, social links, services, education and gallery items: `src/data.js`
- Images: `public/images/` (add a file, then add a row in `projects` in `src/data.js`)
- Colors / fonts: `tailwind.config.js` (plum palette unchanged)
- Process steps, tools, certification: `src/data.js`
- Social links left as `#` are hidden until you add real URLs
- Pages: src/pages/Pages.jsx (Home, About, Services, Portfolio, Contact) — uses HashRouter so it works on any static host

- Skills page content (tool groups, design skills, strengths): `toolGroups`, `designSkills`, `strengths` in `src/data.js`
- LinkedIn icon links to `profile.socials.linkedin` (taken from the QR code); add the other social URLs there too

## Redesign notes
- Same plum palette and Bebas Neue / Poppins / Inter type; fonts are now self-hosted via @fontsource (no Google Fonts request).
- Layout language: flat colour blocks, sharp-edged cards, full-screen menu, indexed services list, horizontal featured strip, side-panel project viewer.

## Notes
- The site always opens on Home. To keep deep links such as `/#/contact`, set `START_ON_HOME = false` in `src/main.jsx`.
- Colors come from the portfolio slides (see `tailwind.config.js`). The page gradient and curved lines live in `Background` in `src/components/Shared.jsx`.
