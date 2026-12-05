import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import express from 'express';
import fs from 'fs';
import http from 'http';
import path from 'path';
import { WebSocketServer, WebSocket } from 'ws';
import { db } from './server/db';
import { ensureDemoWorkspace } from './server/seed';
import {
  commitCloudDatabaseSnapshot,
  hasConfiguredCloudTargets,
  hydrateDatabaseOnStartup,
  strictCloudWriteMiddleware,
} from './server/cloudPersistence';
import { injectSeoIntoHtml, SITEMAP_PUBLIC_ROUTES } from './server/seoRenderer';
import { authenticateToken, isAllowedCorsOrigin } from './server/middleware';
import authRoutes from './server/routes/auth';
import pmsCoreRoutes from './server/routes/pmsCore';
import pmsOpsRoutes, { setWsBroadcaster } from './server/routes/pmsOperations';
import extensionRoutes, { setExtensionWsBroadcaster } from './server/routes/extension';
import aiStudioRoutes from './server/routes/aiStudio';
import booksRoutes from './server/routes/books';
import { booksDb, ensureDemoBooksWorkspace } from './server/booksDb';
import {
  commitBooksDatabaseSnapshot,
  hasConfiguredBooksCloudTargets,
  hydrateBooksDatabaseOnStartup,
  strictBooksCloudWriteMiddleware,
} from './server/booksCloudPersistence';
import { startPromoAutomationScheduler, stopPromoAutomationScheduler } from './server/promoAutomation';
import {
  setPortalVerifierWsBroadcaster,
  startPortalRecheckScheduler,
  stopPortalRecheckScheduler,
} from './server/portalVerifier';

dotenv.config();

const app = express();
app.set('trust proxy', 1);
app.use(cookieParser());
app.use(
  express.json({
    limit: '20mb',
    verify: (req: any, _res, buf) => {
      req.rawBody = buf;
    },
  })
);

// Security headers (allow iframe embedding in AI Studio preview without X-Frame-Options)
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

// Explicit origin-allowlisted CORS for cross-origin InfinityFree frontend -> Render/Koyeb backend
app.use('/api', (req, res, next) => {
  const reqOrigin = String(req.headers.origin || '').trim();
  if (!reqOrigin) {
    return next();
  }
  if (req.path.startsWith('/v1/extension/')) {
    return next();
  }
  if (!isAllowedCorsOrigin(req, reqOrigin)) {
    if (req.method === 'OPTIONS') {
      return res.status(403).json({ error: 'Origin not allowed by CORS policy' });
    }
    return next();
  }
  res.setHeader('Access-Control-Allow-Origin', reqOrigin);
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Vary', 'Origin');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'Authorization, Content-Type, X-Requested-With, X-Session-Passive, X-Easyfirms-Sync-Token, X-Device-Id, X-Device-Label'
  );
  res.setHeader('Access-Control-Expose-Headers', 'X-Session-Expires-At, Content-Disposition');
  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }
  return next();
});

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'EASYFIRMS API', ephemeralMirror: true });
});

function resolvePublicOrigin(req: express.Request): string {
  const envUrl = String(process.env.APP_URL || '').trim().replace(/\/+$/, '');
  if (/^https?:\/\//i.test(envUrl) && !envUrl.includes('MY_APP_URL')) {
    return envUrl;
  }
  const proto = String(req.headers['x-forwarded-proto'] || req.protocol || 'https').split(',')[0].trim();
  const host = String(req.headers['x-forwarded-host'] || req.get('host') || 'localhost:3000').split(',')[0].trim();
  return `${proto}://${host}`;
}

app.get('/robots.txt', (req, res) => {
  const origin = resolvePublicOrigin(req);
  res.type('text/plain; charset=utf-8').send(
    [
      'User-agent: *',
      'Allow: /',
      'Allow: /ca-practice-management-software',
      'Allow: /gst-compliance-software',
      'Allow: /tax-audit-task-management',
      'Allow: /ca-firm-billing-software',
      'Disallow: /pms/',
      'Disallow: /account/',
      'Disallow: /api/',
      'Disallow: /login',
      'Disallow: /register',
      'Disallow: /checkout',
      `Sitemap: ${origin}/sitemap.xml`,
      '',
    ].join('\n')
  );
});

app.get('/sitemap.xml', (req, res) => {
  const origin = resolvePublicOrigin(req);
  const lastMod = new Date().toISOString().slice(0, 10);

  const urlNodes = SITEMAP_PUBLIC_ROUTES.map(
    (r) =>
      `  <url>\n    <loc>${origin}${r.path}</loc>\n    <lastmod>${lastMod}</lastmod>\n    <changefreq>${r.changefreq}</changefreq>\n    <priority>${r.priority}</priority>\n  </url>`
  ).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlNodes}\n</urlset>\n`;
  res.type('application/xml; charset=utf-8').send(xml);
});

app.use('/api/v1', strictCloudWriteMiddleware);
app.use('/api/v1/books', strictBooksCloudWriteMiddleware);
app.use('/api/v1', authRoutes);
app.use('/api/v1', pmsCoreRoutes);
app.use('/api/v1', pmsOpsRoutes);
app.use('/api/v1', extensionRoutes);
app.use('/api/v1', aiStudioRoutes);
app.use('/api/v1/books', booksRoutes);

app.use('/api', (_req, res) => {
  res.status(404).json({ error: 'API endpoint not found' });
});

app.use('/api', (err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  const status = Number(err?.status || err?.statusCode || 500);
  const message = err instanceof Error ? err.message : 'Internal server error';
  if (!res.headersSent) {
    res.status(status >= 400 && status < 600 ? status : 500).json({ error: message });
  }
});

const server = http.createServer(app);

// Real-time WebSocket hub scoped strictly by authenticated firmId
const wss = new WebSocketServer({ server, path: '/ws' });
const firmSockets = new Map<string, Set<WebSocket>>();

wss.on('connection', (ws, req) => {
  const url = new URL(req.url || '/ws', 'http://localhost');
  const token = url.searchParams.get('token') || '';
  const auth = token ? authenticateToken(token) : null;
  if (!auth) {
    ws.close(1008, 'Unauthorized');
    return;
  }

  let set = firmSockets.get(auth.firmId);
  if (!set) {
    set = new Set();
    firmSockets.set(auth.firmId, set);
  }
  set.add(ws);

  ws.send(JSON.stringify({ event: 'presence:connected', payload: { userId: auth.userId, firmId: auth.firmId } }));

  ws.on('close', () => {
    firmSockets.get(auth.firmId)?.delete(ws);
  });
});

const broadcastToFirm = (firmId: string, event: string, payload: unknown) => {
  const sockets = firmSockets.get(firmId);
  if (!sockets) return;
  const msg = JSON.stringify({ event, payload });
  for (const client of sockets) {
    if (client.readyState === WebSocket.OPEN) {
      client.send(msg);
    }
  }
};

setWsBroadcaster(broadcastToFirm);
setExtensionWsBroadcaster(broadcastToFirm);
setPortalVerifierWsBroadcaster(broadcastToFirm);

async function start() {
  const hydration = await hydrateDatabaseOnStartup();
  ensureDemoWorkspace();
  console.log(`EASYFIRMS ephemeral mirror ready (${hydration.source}: ${hydration.detail})`);

  if (hasConfiguredCloudTargets()) {
    commitCloudDatabaseSnapshot({ reason: 'startup_baseline' }).catch(() => {});
  }

  const booksHydration = await hydrateBooksDatabaseOnStartup();
  ensureDemoBooksWorkspace();
  console.log(`EASYFIRMS Books ephemeral mirror ready (${booksHydration.source}: ${booksHydration.detail})`);

  if (hasConfiguredBooksCloudTargets()) {
    commitBooksDatabaseSnapshot({ reason: 'startup_baseline' }).catch(() => {});
  }

  const PORT = Number(process.env.PORT || 3000);
  const apiOnly = process.env.API_ONLY === 'true' || process.env.BACKEND_ONLY === 'true';

  if (apiOnly) {
    app.get('*', (req, res, next) => {
      if (req.path.startsWith('/api')) {
        return next();
      }
      return res.status(200).json({
        ok: true,
        service: 'EASYFIRMS API',
        mode: 'api-only',
        frontend: process.env.PUBLIC_FRONTEND_URL || null,
      });
    });
  } else if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);

    app.get('*', async (req, res, next) => {
      if (req.path.startsWith('/api') || (req.path.includes('.') && !req.path.endsWith('.html'))) {
        return next();
      }
      try {
        const indexPath = path.resolve(process.cwd(), 'index.html');
        const template = fs.readFileSync(indexPath, 'utf8');
        const transformed = await vite.transformIndexHtml(req.originalUrl, template);
        const seoHtml = injectSeoIntoHtml(transformed, req.originalUrl, resolvePublicOrigin(req));
        return res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(seoHtml);
      } catch (err) {
        return next(err);
      }
    });
  } else {
    const distPath = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distPath, { index: false }));
    app.get('*', (req, res, next) => {
      if (req.path.startsWith('/api') || (req.path.includes('.') && !req.path.endsWith('.html'))) {
        return next();
      }
      const indexHtml = path.join(distPath, 'index.html');
      if (fs.existsSync(indexHtml)) {
        const template = fs.readFileSync(indexHtml, 'utf8');
        const seoHtml = injectSeoIntoHtml(template, req.originalUrl, resolvePublicOrigin(req));
        return res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(seoHtml);
      }
      return res.status(200).json({
        ok: true,
        service: 'EASYFIRMS API',
        mode: 'api-only',
        frontend: process.env.PUBLIC_FRONTEND_URL || null,
      });
    });
  }

  server.listen(PORT, '0.0.0.0', () => {
    console.log(`EASYFIRMS running on http://0.0.0.0:${PORT}`);
    startPromoAutomationScheduler();
    startPortalRecheckScheduler();
  });
}

const shutdown = () => {
  stopPromoAutomationScheduler();
  stopPortalRecheckScheduler();
  try {
    db.close();
  } catch {
    // ignore close error on shutdown
  }
  try {
    booksDb.close();
  } catch {
    // ignore close error on shutdown
  }
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(0), 1000).unref();
};

process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);

start();
