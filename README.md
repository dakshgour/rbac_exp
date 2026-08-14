# Experiment 3 — Role-Based Authentication & Route Protection

Full-stack demo implementing JWT authentication, refresh-token rotation, RBAC,
protected/role-based routing, Axios interceptors, and conditional UI rendering.

```
rbac-auth-app/
├── backend/   Express API (JWT + RBAC)
└── frontend/  React + Vite client
```

## Demo accounts

| Role   | Username | Password   |
|--------|----------|------------|
| Admin  | admin    | admin123   |
| Editor | editor   | editor123  |
| Viewer | viewer   | viewer123  |

## Run locally

**Backend**
```bash
cd backend
cp .env.example .env      # edit secrets if you like
npm install
npm run dev                # http://localhost:5000
```

**Frontend** (new terminal)
```bash
cd frontend
cp .env.example .env       # VITE_API_URL=http://localhost:5000/api
npm install
npm run dev                 # http://localhost:5173
```

Open http://localhost:5173, sign in with a demo account, and explore the
role-gated `/admin`, `/editor`, `/dashboard`, and `/posts` routes.

## How each experiment concept maps to code

| Concept | File |
|---|---|
| JWT sign/verify | `backend/src/utils/tokens.js` |
| Login / refresh / logout endpoints | `backend/src/routes/auth.js` |
| Auth + RBAC middleware | `backend/src/middleware/auth.js` |
| Role → permission map | `backend/src/data/permissions.js` |
| Axios request interceptor (attach token) | `frontend/src/api/axiosClient.js` |
| Axios response interceptor (401 → refresh → retry) | `frontend/src/api/axiosClient.js` |
| Protected routes | `frontend/src/components/ProtectedRoute.jsx` |
| Role-based routes | `frontend/src/components/RoleRoute.jsx` |
| Conditional rendering by permission | `frontend/src/components/PermissionGate.jsx` |
| Token storage strategy (in-memory access token + httpOnly refresh cookie) | `frontend/src/api/axiosClient.js`, `backend/src/routes/auth.js` |

## Deploy

### Backend → Render
1. Push this repo to GitHub.
2. In Render, "New +" → "Web Service" → connect the repo.
3. Render will read `backend/render.yaml` (Blueprint) or, if deploying manually,
   set **Root Directory** to `backend`, build command `npm install`, start
   command `npm start`.
4. Set environment variables: `ACCESS_TOKEN_SECRET`, `REFRESH_TOKEN_SECRET`
   (long random strings), `NODE_ENV=production`, `CLIENT_ORIGIN` = your
   deployed Vercel URL (e.g. `https://your-app.vercel.app`).
5. Note the resulting backend URL, e.g. `https://rbac-auth-backend.onrender.com`.

### Frontend → Vercel
1. In Vercel, "Add New" → "Project" → import the same repo.
2. Set **Root Directory** to `frontend`.
3. Framework preset: Vite. Build command `npm run build`, output `dist`.
4. Add environment variable `VITE_API_URL` = `https://<your-render-backend>/api`.
5. Deploy. Then go back to Render and update `CLIENT_ORIGIN` to the final
   Vercel URL so CORS allows it, and redeploy the backend.

Because the refresh token travels in an httpOnly, `SameSite=None; Secure`
cookie in production, both the frontend and backend must be served over
HTTPS — which Vercel and Render provide by default.

## Notes on security choices (Section 3 of the experiment)

- The **access token** lives only in memory on the client (a JS variable in
  `axiosClient.js`) — never in `localStorage`/`sessionStorage` — to reduce
  XSS exposure.
- The **refresh token** is stored in an `httpOnly` cookie the JS on the page
  can never read, and is revocable server-side (`refreshTokenStore.js`).
- Authorization is enforced **server-side** (`authorizeRoles` middleware) even
  though the UI also hides disallowed actions — client-side checks are only
  ever a UX nicety, never the real security boundary.
