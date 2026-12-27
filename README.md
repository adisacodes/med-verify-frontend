# MedVerify Frontend

The React website for MedVerify: check whether a medicine is on Kenya's Pharmacy and Poisons Board (PPB) register, and report suspicious products.

The API it talks to lives in [med-verify-backend](https://github.com/adisacodes/med-verify-backend).

**Live demo:** _coming soon_

> **Not affiliated with the PPB.** A match on the register means a product is registered in Kenya. It cannot confirm that the specific pack in someone's hand is genuine, and "not found" does not prove a product is fake.

## Pages

- **Home**: what the app does, and what it can and can't tell you
- **Search**: find a medicine by name, active ingredient, or registration number
- **Verify**: check one registration number, with an expiry warning and a "Report this product" button
- **Reports**: submit a report with an optional map pin, see your own reports and their review status, and browse approved reports on a map
- **Review** (admins only): approve or reject reports
- **Login / Register**

Searching and verifying need no account. Submitting a report does.

## Tech stack

React, Vite, Tailwind CSS v4, React Router, Leaflet with OpenStreetMap tiles (no API key needed).

## Project structure

```
src/
  api/client.js        small fetch helpers that attach the login token
  context/AuthContext.jsx   who is logged in
  components/          Navbar, LocationPicker, ReportsMap, MyReports
  pages/               Home, Search, Verify, Reports, Review, Login, NotFound
```

## Getting started

You need Node.js and the backend running (see its README).

```bash
git clone https://github.com/adisacodes/med-verify-frontend.git
cd med-verify-frontend
npm install
cp .env.example .env
npm run dev
```

Open `http://localhost:5173`.

### Environment variable

| Variable | Purpose |
|---|---|
| `VITE_API_URL` | Address of the backend API, for example `http://127.0.0.1:5000/api` |

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview the production build |
| `npm run lint` | Check the code with ESLint |

## Notes

- The "Use my location" button works on `localhost` and on HTTPS sites only.
- Map tiles come from OpenStreetMap. Keep the attribution shown on the map.
- Because this is a single-page app, the host must send every path to `index.html`, or refreshing a page like `/verify` will show a 404.
- Reports are community observations. This app does not forward them to the PPB.

## License

See the `LICENSE` file.