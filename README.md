# EASYFIRMS — Practice Management System (PMS)

**EASYFIRMS** is a multi-tenant Practice Management SaaS platform built for Indian Chartered Accountants (CAs), Company Secretaries (CS), and Tax Practitioners, inspired by `finexo.in`.

## Tech Stack
- **Frontend**: React 19, Vite 8, TypeScript, Tailwind CSS v4, React Router v7, Recharts, Lucide React
- **Backend**: Express + TypeScript (`server.ts`), WebSockets (`ws` at `/ws`), Better-SQLite3 (using shared Cloudflare D1 schema)
- **Object Storage**: Real **Cloudflare R2 S3-compatible V4 API** (`server/r2Storage.ts`) with scoped local sandbox fallback (`data/r2-vault/`) when bucket credentials are not yet configured
- **Security**: Salted `scrypt` password hashing, HttpOnly `SameSite=None; Partitioned` session cookies + Bearer auth, AES-256-GCM encrypted client portal logins & R2 credentials, strict `firm_id` multi-tenant isolation, RBAC permission checks, and security activity logs

---

## Local Development
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the full-stack server (Express API + WebSocket + Vite SPA on port `3000`):
   ```bash
   npm run dev
   ```
3. Run the automated end-to-end & multi-tenant isolation test suite:
   ```bash
   node tests/e2e.mjs
   ```

### Demo Access
On `/login`, click:
- **Demo Workspace (Partner)** (`shreej20061@gmail.com` / `Shree AMS & Associates`)
- **Demo Workspace (Staff)** (`rohan@shreeams.in`)
Or register a brand new CA firm from `/register`.

---

## Cloudflare Production Deployment
The repository includes a complete Cloudflare deployment configuration in `/cloudflare/`:
1. Create a D1 database, R2 bucket, and KV namespace:
   ```bash
   npx wrangler d1 create easyfirms_db
   npx wrangler r2 bucket create easyfirms-vault
   npx wrangler kv namespace create SESSION_KV
   ```
2. Update IDs in `/cloudflare/wrangler.toml` and apply the schema migration:
   ```bash
   npx wrangler d1 migrations apply easyfirms_db --remote --config cloudflare/wrangler.toml
   ```
3. Build the SPA and deploy the Worker:
   ```bash
   npm run build
   npx wrangler deploy --config cloudflare/wrangler.toml
   ```

---

## InfinityFree (`easyfirm.rf.gd`) + Render / Koyeb Split Deployment

InfinityFree only serves static files and PHP (`htdocs/`), so the Node.js backend (`server.ts`) runs on Render or Koyeb free tier while your built React SPA lives on InfinityFree:

1. **Deploy the Node.js Backend (Render or Koyeb Free Tier)**:
   - Connect this repository on Render (uses `render.yaml`) or Koyeb with Build Command `npm install && npm run build` and Start Command `npm start`.
   - Set environment variables:
     - `NODE_ENV=production`
     - `ALLOWED_ORIGINS=https://easyfirm.rf.gd`
     - `PUBLIC_FRONTEND_URL=https://easyfirm.rf.gd`
     - `APP_URL=https://your-backend.onrender.com` (your live Render/Koyeb URL)
     - `SESSION_SECRET`, `CREDENTIAL_ENCRYPTION_KEY`, `SUPERADMIN_PASSWORD`
     - Cloud DB keys: `TRIGIS_ENDPOINT`, `TRIGIS_ACCESS_KEY_ID`, `TRIGIS_SECRET_ACCESS_KEY`, `TRIGIS_BUCKET`, `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET_NAME`, `STRICT_CLOUD_PERSISTENCE=true`
2. **Build the Frontend for InfinityFree**:
   ```bash
   VITE_API_BASE_URL=https://your-backend.onrender.com npm run build
   ```
3. **Upload to InfinityFree (`easyfirm.rf.gd`)**:
   - In InfinityFree Dashboard -> **SSL Certificates**, issue a free SSL certificate for `easyfirm.rf.gd` (once the 72-hour DNS notice finishes propagating).
   - Open **File Manager** -> `/htdocs/`, remove the default welcome placeholder files, and upload **all contents** inside `dist/` (including `index.html`, `assets/`, `src/`, `favicon.ico`, and the hidden `.htaccess` file).

---

## API Overview (`/api/v1/*`)
- **Auth & Firms**: `POST /auth/register`, `POST /auth/login`, `POST /auth/demo-login`, `GET /auth/me`, `POST /auth/switch-firm`, `POST /firms`
- **Dashboard & Search**: `GET /dashboard`, `GET /search?q=`, `GET /notifications`
- **Tasks & Compliance**: `GET/POST/PUT/DELETE /tasks`, `POST /tasks/preview-eligibility`, `POST /tasks/generate-compliance`, `POST /tasks/bulk-update`, `GET/POST /tasks/successor-rules`
- **Clients & Contacts**: `GET/POST/PUT/DELETE /clients`, `POST /clients/:id/reveal-logins`, `POST /clients/bulk-edit`, `GET /clients/import/template`, `POST /clients/import/preview`, `POST /clients/import/commit`, `GET/POST/PUT/DELETE /contacts`, `GET/POST/PUT/DELETE /todos`
- **Operations & Finance**: `GET/POST/PUT/DELETE /payments`, `GET/POST/PUT/DELETE /registers`, `GET/POST /messages/conversations`, `POST /bulk-messages/send`, `GET/POST /attendance`, `GET/POST /time-tracking/*`
- **R2 Vault, Fees, Settings & Billing**: `GET/POST/DELETE /files`, `GET /files/:id/download`, `GET/POST /fees/*`, `GET/PUT /settings`, `GET/POST /users`, `POST /integrations/:provider/connect`, `POST /billing/create-order`, `POST /billing/verify`

---

## Module Coverage (Phase 1 Completed)
- **Public Website & GST Calculators**: Home, Pricing, Contact lead capture, GST inclusive/exclusive & CGST/SGST/IGST calculator, Late Fee & Advance Tax calculators.
- **PMS Core**: Dashboard (Tasks/To-Do/Live Timer tabs + due buckets + Recharts), Full Task lifecycle (Add, List, Checklists, Files, Categories, Task Types, QRMP Compliance Engine, Successor Rules), Clients (8-tab form, Encrypted Logins, Bulk Edit, XLSX Import, QRMP), Contact Persons & DSC Expiry Tracker, To-Dos.
- **PMS Operations**: Receipts & Payments (with Client-Wise & Pending Balance reports), Register In/Out, Real-time WebSocket Chat + Floating Drawer, 3-Step Bulk WhatsApp/Email + Automation Rules, Attendance & Holidays, Live Time Tracking, RBAC Users, Cloudflare R2 Vault Integration, Razorpay Sandbox/Live Billing, Reports, and Fees Tracking.
- **Phase 2 Roadmap Slots**: EASYFIRMS Books & Websites Builder previews accessible from the Level 1 rail.
