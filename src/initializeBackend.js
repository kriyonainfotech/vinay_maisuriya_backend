const { connectDatabase } = require('./config/db');
const { ensureSuperAdmin } = require('./controllers/authController');
const { ensureSiteContent } = require('./controllers/siteContentController');

let initialization;

async function initialize() {
  const mongoUri = process.env.MONGO_URI || (
    process.env.VERCEL ? undefined : 'mongodb://127.0.0.1:27017/vinay_maisuriya'
  );
  await connectDatabase(mongoUri);
  await ensureSuperAdmin();
  await ensureSiteContent();
}

function initializeBackend() {
  if (!initialization) {
    initialization = initialize().catch((error) => {
      initialization = undefined;
      throw error;
    });
  }
  return initialization;
}

module.exports = { initializeBackend };
