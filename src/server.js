const app = require('./app');
const connectDB = require('./config/db');
const env = require('./config/env');

async function startServer() {
  await connectDB();

  app.listen(env.port, () => {
    console.log(`Server running on port ${env.port}`);
  });
}

startServer().catch((error) => {
  console.error('Failed to start server:', error.message);
  process.exit(1);
});
