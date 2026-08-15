const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');  // تأكد أن المسار صحيح داخل backend/models

const saltRounds = 10;

async function createAdmin() {
  try {
    await mongoose.connect('mongodb+srv://najahbh527_db_user:ma123ma@cluster0.olv5c7k.mongodb.net/?appName=Cluster0', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    const plainPassword = '123456';

    const hashedPassword = await bcrypt.hash(plainPassword, saltRounds);

    const adminUser = new User({
      name: 'admin',
      email: 'admin@example.com',
      phone: '1234567890',
      password: hashedPassword,
      role: 'admin'
    });

    await adminUser.save();
    console.log('Admin account created successfully!');

    await mongoose.disconnect();
  } catch (err) {
    console.error('Error creating admin:', err);
  }
}

createAdmin();
