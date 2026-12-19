const express = require('express');
const cors = require('cors');
const path = require('path');
const apiRoutes = require('./routes');
const { notFound } = require('./middleware/notFound');
const { errorHandler } = require('./middleware/errorHandler');
const { UPLOAD_DIR } = require('./middleware/uploadMiddleware');
const { initializeBackend } = require('./initializeBackend');
const { getUploadedMedia } = require('./controllers/siteContentController');

/**
 * Create and configure the Express application instance.
 */
function createApp() {
  const app = express();

  const allowedOrigins = (process.env.CLIENT_ORIGIN || 'http://localhost:5173')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

  app.use(
    cors({
      origin(origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
          callback(null, true);
        } else {
          callback(new Error(`Origin ${origin} not allowed by CORS`));
        }
      },
      credentials: true,
    })
  );

  app.use((_req, res, next) => {
    initializeBackend().then(
      () => next(),
      (error) => {
        console.error('Failed to initialize backend:', error.message);
        res.status(503).json({ success: false, message: 'Backend initialization failed' });
      }
    );
  });

  app.use(express.json({ limit: '5mb' }));
  app.use(express.urlencoded({ extended: true }));
  app.use('/uploads', express.static(UPLOAD_DIR));
  app.use('/uploads', express.static(path.join(__dirname, '..', 'public', 'uploads')));
  app.get('/uploads/:filename', getUploadedMedia);

  app.get('/', (_req, res) => {
    res.status(200).json({
      success: true,
      message: 'Welcome to the Vinay Maisuriya CMS & API server',
    });
  });

  app.use('/api', apiRoutes);

  app.use(notFound);
  app.use(errorHandler);

  return app;
}

module.exports = createApp();
