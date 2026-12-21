# GENOVA AI

Intelligent Campus Operations and Maintenance Management System — a frontend-only React demonstration application.

## Demo roles

- Student: `/login/student`
- Maintenance Staff: `/login/staff`
- Administrator: `/login/admin`

All authentication is simulated. No passwords are securely stored or sent to a backend.

## Requirements

- macOS or another supported operating system
- Node.js 18 or newer
- npm
- Visual Studio Code

## Install and run

```bash
cd genova-ai
npm install
npm run dev
```

Open the local URL shown by Vite, normally `http://localhost:5173/`.

Stop the server with `Control+C`. Restart it with `npm run dev`.

## Production build

```bash
npm run build
npm run preview
```

## Main features

- Responsive public university landing page
- Demo student, staff, and administrator dashboards
- Complaint submission, search, filtering, tracking, and status updates
- Leaflet and OpenStreetMap campus map with sample building and complaint markers
- Recharts analytics and department performance
- Appearance and branding customization persisted in browser localStorage
- Complaint and theme state persisted locally for demonstration

## Frontend-only limitation

GENOVA AI does not contain a backend, database, real authentication, or real AI service. Data is mock or browser-local. In a future phase, replace the React context and localStorage services with API calls and server-side authorization.
