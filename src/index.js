require('dotenv').config({ quiet: true });

const app = require('./app');
const { connectDatabase } = require('./config/database');

const host = process.env.HOST || '127.0.0.1';
const port = Number(process.env.PORT) || 3005;

async function startServer() {
    await connectDatabase(process.env.MONGODB_URI);

    return app.listen(port, host, () => {
        console.log(`REST API is running at http://${host}:${port}`);
    });
}

if (require.main === module) {
    startServer().catch((error) => {
        console.error('Failed to start server:', error.message);
        process.exitCode = 1;
    });
}

module.exports = { startServer };
