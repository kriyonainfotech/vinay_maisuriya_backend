require('dotenv').config();
const mongoose = require('mongoose');
const app = require('./app');
const { initializeBackend } = require('./initializeBackend');

const PORT = Number(process.env.PORT) || 5000;

async function startServer() {
  try {
    await initializeBackend();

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
