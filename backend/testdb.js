
const db = require('./db');

async function testConnection() {
    try {
        const connection = await db.getConnection();
        console.log('MySQL connected successfully!');
        connection.release();
        process.exit(0);
    } catch (error) {
        console.log('Database connection failed:', error.message);
        process.exit(1);
    }
}

testConnection();
