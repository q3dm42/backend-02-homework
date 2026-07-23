const mongoose = require('mongoose');

async function connectDatabase(uri) {
    if (!uri) {
        throw new Error('MONGODB_URI is not set');
    }

    await mongoose.connect(uri);
    console.log('Connected to MongoDB');
}

module.exports = { connectDatabase };
