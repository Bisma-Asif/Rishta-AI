const User = require('../models/User.model');

const DEFAULT_EMAIL = 'admin@rishtaai.com';
const DEFAULT_PASSWORD = 'Admin@123456';

const ensureAdmin = async () => {
  const adminEmail = (process.env.ADMIN_EMAIL || DEFAULT_EMAIL).toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || DEFAULT_PASSWORD;

  const existing = await User.findByEmail(adminEmail);
  if (existing) {
    if (existing.role !== 'admin') {
      await User.updateById(existing._id || existing.id, { role: 'admin' });
      console.log(`👑 Admin role fixed for: ${adminEmail}`);
    }
    return { created: false, email: adminEmail };
  }

  await User.create({
    name: 'Admin',
    age: 30,
    gender: 'Male',
    religion: 'Islam',
    city: 'Lahore',
    email: adminEmail,
    password: await User.hashPassword(adminPassword),
    education: 'BS Computer Science',
    profession: 'Platform Administrator',
    interests: ['Technology'],
    role: 'admin',
    verified: true,
    verificationStatus: 'verified',
    profileCompletion: 100,
  });

  console.log(`👑 Admin ready: ${adminEmail}`);
  return { created: true, email: adminEmail };
};

module.exports = { ensureAdmin };
