const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const app = express();

app.use(cors({ origin: true, credentials: true }));
app.options('*', cors({ origin: true }));

app.use(express.json({ limit: '200kb' }));
app.use('/uploads', express.static('uploads'));
app.use('/assets', express.static('assets'));

// Helper: safely require and mount a router module
function safeMount(mountPath, requirePath) {
  try {
    const fullPath = path.resolve(__dirname, requirePath);
    if (!fs.existsSync(fullPath + '.js') && !fs.existsSync(fullPath) && !fs.existsSync(requirePath)) {
      throw new Error(`Module not found: ${requirePath} (resolved: ${fullPath})`);
    }

    let router;
    try {
      router = require(requirePath);
    } catch (err) {
      console.error(`Error requiring ${requirePath}:`, err && err.stack ? err.stack : err);
      throw err;
    }

    if (!router || (typeof router !== 'function' && typeof router !== 'object')) {
      throw new Error(`Invalid router exported from ${requirePath}`);
    }

    if (typeof mountPath !== 'string' || !mountPath.startsWith('/')) {
      throw new Error(`Invalid mountPath "${String(mountPath)}" for ${requirePath}`);
    }

    function validateRouterPaths(routerInstance) {
      if (typeof routerInstance.stack === 'undefined') return;
      routerInstance.stack.forEach((layer) => {
        if (layer.route && layer.route.path) {
          const routePath = layer.route.path;
          if (typeof routePath === 'undefined' || routePath === null || routePath === '') {
            throw new Error(`Invalid route path (undefined/empty) in ${requirePath}: ${layer.regexp}`);
          }
          if (typeof routePath === 'string' && routePath.includes('*') && !routePath.includes('(')) {
            throw new Error(`Unnamed wildcard '*' detected in ${requirePath}: ${routePath}. Use /:catchAll(.*) instead.`);
          }
          console.log(`Validated route in ${requirePath}: ${routePath}`);
        } else if (layer.handle && layer.handle.stack) {
          validateRouterPaths(layer.handle);
        }
      });
    }
    validateRouterPaths(router);

    try {
      app.use(mountPath, router);
      console.log(`Mounted router ${requirePath} on ${mountPath}`);
    } catch (err) {
      console.error(`Failed to mount router ${requirePath} on ${mountPath}:`, err && err.stack ? err.stack : err);
      throw err;
    }
  } catch (err) {
    console.error(`safeMount fallback for ${mountPath} (module: ${requirePath}):`, err && err.stack ? err.stack : err);
    console.error('Likely cause: Undefined/invalid route path or unnamed wildcard (use /:catchAll(.*)).');
    app.use(mountPath, (req, res) => {
      res.status(500).json({
        error: `Server route ${mountPath} unavailable`,
        details: err && err.message ? err.message : String(err),
        hint: 'Fix unnamed * wildcards in routes for Express 5+.'
      });
    });
  }
}

// Mount API routers safely
safeMount('/api/auth', './routes/auth');
safeMount('/api/contacts', './routes/contactRoutes');
safeMount('/api/faqs', './routes/faqRoutes');
safeMount('/api/nfts', './routes/nftRoutes');
safeMount('/api/announcements', './routes/announcementRoutes');

// Global 404 handler
app.use('/:catchAll(.*)', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Generic error handler
app.use((err, req, res, next) => {
  console.error('Unhandled error (middleware):', err && err.stack ? err.stack : err);
  if (res.headersSent) return next(err);
  res.status(500).json({ error: 'Internal server error' });
});

// Global handlers to log and keep process alive
process.on('uncaughtException', (err) => {
  console.error('uncaughtException:', err && err.stack ? err.stack : err);
});
process.on('unhandledRejection', (reason) => {
  console.error('unhandledRejection:', reason && reason.stack ? reason.stack : reason);
});

// Start server
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});

// Connect to MongoDB in background
const MONGO_URI = process.env.MONGO_URI;
const DB_NAME = process.env.DB_NAME || 'GoSky';

if (!MONGO_URI) {
  console.warn('MONGO_URI not set in .env — DB connection skipped until set.');
} else {
  mongoose.connect(MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    dbName: DB_NAME
  })
    .then(() => {
      console.log(`Connected to MongoDB (db: ${DB_NAME})`);
    })
    .catch((err) => {
      console.error('MongoDB connection error (continuing without DB):', err && err.stack ? err.stack : err);
    });
}