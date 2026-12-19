require('dotenv').config();
const mongoose = require('mongoose');
const { createApp } = require('./app');
const { connectDatabase } = require('./config/db');
const { ensureSuperAdmin } = require('./controllers/authController');
const { ensureSiteContent } = require('./controllers/siteContentController');

const PORT = Number(process.env.PORT) || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/vinay_maisuriya';

async function startServer() {
  try {
    await connectDatabase(MONGO_URI);
    await ensureSuperAdmin();
    await ensureSiteContent();

    const app = createApp();
    const server = app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });

    const shutdown = async (signal) => {
      console.log(`\nReceived ${signal}. Closing server...`);
      server.close(async () => {
        await mongoose.connection.close();
        process.exit(0);
      });
    };

    process.on('SIGINT', () => shutdown('SIGINT'));
    process.on('SIGTERM', () => shutdown('SIGTERM'));
  } catch (error) {
    console.error('Failed to start backend server:', error.message);
    process.exit(1);
  }
}

startServer();
