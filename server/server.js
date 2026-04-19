require('dotenv').config();
const app = require('./app');
const { sequelize } = require('./models');

const PORT = process.env.PORT || 5000;

sequelize.authenticate()
  .then(() => console.log('✅ Database connected'))
  .catch(error => {
    console.error('❌ Database connection failed:', error.message);
    process.exit(1);
  });

sequelize.sync({ alter: true })
  .then(() => {
    const server = app.listen(PORT, () => {
      console.log(`🚀 Server is running on http://localhost:${PORT}`);
    });

    // Handle port already in use
    server.on('error', (err) => {
      if (err.code === 'EADDRINUSE') {
        const altPort = 5001;
        console.log(`⚠️ Port ${PORT} in use, trying ${altPort}...`);
        const altServer = app.listen(altPort, () => {
          console.log(`🚀 Server is running on http://localhost:${altPort}`);
        });
      }
    });
  })
  .catch(error => {
    console.error('❌ Sync failed:', error.message);
    process.exit(1);
  });
