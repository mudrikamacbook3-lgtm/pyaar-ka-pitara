# Pyaar Ka Pitara — MERN website

A responsive custom-gifting storefront built with MongoDB, Express, React and Node.js.

## Brand setup
- Business name: **Pyaar Ka Pitara**
- Visual direction: luxury ivory, warm beige and soft gold.
- Tagline: **Khushiyon ka Pitara** (editable in `client/src/App.jsx`).

## Included
- Responsive storefront with collections for weddings, trousseau, baby showers, birthdays and custom gifts.
- MongoDB-backed product catalogue and enquiry form.
- WhatsApp enquiry shortcut.
- Admin API for product management and enquiry review.
- Basic API rate limiting, Helmet security headers, CORS and JWT-protected admin endpoints.
- Sample products via a seed script.

## 1. Requirements
- Node.js 20 or newer
- A MongoDB Atlas database (free tier is sufficient to start)

## 2. Run locally
From the project root:

```bash
cp server/.env.example server/.env
cp client/.env.example client/.env
```

Edit `server/.env` and set `MONGODB_URI`, a long random `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `CLIENT_URL`, and `WHATSAPP_NUMBER`. Edit `client/.env` with the local API URL and WhatsApp number.

Then:

```bash
npm install
npm run install:all
npm run seed --prefix server
npm run dev
```

Open http://localhost:5173. The API runs at http://localhost:5000.

## 3. Deploy (recommended beginner setup)

### Database — MongoDB Atlas
1. Create a free cluster at https://www.mongodb.com/atlas.
2. Create a database user and allow network access for your deployment host (for a first test, Atlas can allow `0.0.0.0/0`; use least-privilege credentials and tighten access when possible).
3. Copy the connection string and replace the username, password and database name.

### Backend — Render
1. Push this project to a private GitHub repository.
2. Create a new Web Service at https://render.com and connect the repository.
3. Set the root directory to `server`.
4. Build command: `npm install`
5. Start command: `npm start`
6. Add environment variables: `MONGODB_URI`, `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `CLIENT_URL` (your Vercel URL), and `WHATSAPP_NUMBER`.
7. Deploy and test `https://YOUR-API.onrender.com/api/health`.

### Frontend — Vercel
1. Import the same GitHub repository at https://vercel.com.
2. Set the project root directory to `client`.
3. Build command: `npm run build`
4. Output directory: `dist`
5. Add `VITE_API_URL=https://YOUR-API.onrender.com/api` and `VITE_WHATSAPP_NUMBER=91XXXXXXXXXX`.
6. Deploy. Copy the Vercel site URL and set it as `CLIENT_URL` in Render, then redeploy the backend.

### Add your real products
The starter includes sample catalogue entries. Replace their images and copy with your mother's own work. You can add products using the admin-protected API (`POST /api/products`) with a bearer token. Product image URLs should be hosted on a trusted image service or your own storage.

## Important before going public
- Replace the demo brand name, product photos, descriptions, WhatsApp number and social links.
- Change the admin password and JWT secret before deployment. Never commit `.env` files.
- The included admin endpoints are API-ready; a full visual admin dashboard, image upload, payment checkout, shipping integrations and automated order/payment reconciliation are not included in this starter.
- The enquiry form stores requests in MongoDB. If the API is temporarily unavailable, it opens a pre-filled WhatsApp message as a fallback.
- Add your business address, privacy policy, terms, cancellation/refund policy and delivery details before accepting online payments.
