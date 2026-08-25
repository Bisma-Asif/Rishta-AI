require('dotenv').config({ path: require('path').join(__dirname, '../../.env') });
const db = require('../config/db');
const { ensureAdmin } = require('./ensureAdmin');

const run = async () => {
  try {
    await db.connect();
    const result = await ensureAdmin();
    if (result.created) {
      console.log(`✅ Admin created: ${result.email}`);
      console.log(`   Password: ${process.env.ADMIN_PASSWORD || 'Admin@123456'}`);
    } else {
      console.log(`👑 Admin already exists: ${result.email}`);
    }
    process.exit(0);
  } catch (err) {
    console.error('❌ Failed:', err.message);
    process.exit(1);
  }
};

run();
