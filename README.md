# Kevin Holdings – Fuel Station Solutions

Complete React website source, including original project assets, catalogue PDF, responsive styles, logo loader, searchable product catalogue and WhatsApp enquiry form.

## Run locally

Requirements: Node.js 22.12+ (Node.js 24 LTS recommended) and npm.

Open a terminal inside this folder and run:

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite.

## Build for production

```bash
npm run build
```

The static production output is created in `dist/`. This ZIP also includes the prebuilt `dist/` directory, ready to upload to a static host.

## Deploy

### cPanel / shared hosting
Upload the CONTENTS of `dist/` into your domain's web root (such as `public_html/`). The `index.html` file and `assets/` directory need to sit directly inside the web root.

### Vercel / Netlify / Cloudflare Pages
Upload or push the project to your Git repository and connect it to the chosen hosting service.

- Framework: Vite (React)
- Install command: `npm ci`
- Build command: `npm run build`
- Output / publish directory: `dist`

This site is designed to be hosted at the root of a domain. If deploying under a subdirectory, asset paths and Vite base configuration will need to be adapted.

## Update content

- `src/main.jsx`: product data, prices, project and service details, company information, WhatsApp destination, navigation and page structure.
- `src/styles.css`: colours, typography, animation and desktop/mobile design.
- `public/assets/`: logo, product imagery, station concept image, downloadable PDF catalogue and licensed fonts.
- `index.html`: page title and metadata.

The WhatsApp enquiries open a prefilled chat to +94 78 443 9326. The visitor reviews and sends the message in WhatsApp. No server, database, API key or email service is required.

After changing source code or assets, rebuild the site and redeploy the updated `dist/` folder.

## Notes

- Fuel station concept imagery and product pictures are illustrative.
- Check stock, prices, specifications and company contact details before going live.
- The archive intentionally excludes node_modules, Git history and private hosting configuration.
