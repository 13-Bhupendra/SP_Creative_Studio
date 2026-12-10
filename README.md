# SP Creative Studio

Frontend-only React website. There is no application backend or database.

## Run locally

Install dependencies and start the development server from this folder:

```powershell
npm install
npm run dev
```

The site starts on port 3000 or the next available port. The contact form submits directly to Web3Forms. Reviews and portfolio testimonials are static sample content. Optional studio contact details can be configured with `REACT_APP_CONTACT_EMAIL`, `REACT_APP_CONTACT_INSTAGRAM`, `REACT_APP_CONTACT_INSTAGRAM_HANDLE`, `REACT_APP_CONTACT_PHONE_DISPLAY`, `REACT_APP_CONTACT_PHONE_RAW`, and `REACT_APP_CONTACT_WHATSAPP` in a root `.env.local` file.

## Deploy to Vercel

Keep the project root as the Vercel project root. [vercel.json](./vercel.json) installs dependencies from the root, builds the React app, publishes `build`, and rewrites client-side routes to the app. Add any optional `REACT_APP_CONTACT_*` values in the Vercel project environment settings before deploying.
