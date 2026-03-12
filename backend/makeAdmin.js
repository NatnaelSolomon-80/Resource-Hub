const mongoose = require('mongoose');
require('dotenv').config();
const User = require('./src/models/User');

const email = process.argv[2];

if (!email) {
  console.log('❌ Please provide an email address.');
  console.log('Usage: node makeAdmin.js <user-email>');
  process.exit(1);
}

mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    console.log(`Searching for user with email: ${email}...`);
    const user = await User.findOne({ email });
    
    if (!user) {
      console.log(`❌ User with email ${email} not found.`);
    } else {
      user.role = 'admin';
      await user.save();
      console.log(`✅ Successfully promoted ${user.firstName} {${email}} to Admin!`);
    }
    process.exit(0);
  })
  .catch(err => {
    console.error('Database connection error:', err);
    process.exit(1);
  });
