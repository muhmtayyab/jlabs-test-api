const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

const DB_PATH = path.join(__dirname, 'users.json');

const users = [
  { id: 1, email: 'user@example.com', password: bcrypt.hashSync('password123', 10) },
  { id: 2, email: 'admin@example.com', password: bcrypt.hashSync('admin123', 10) },
];

const data = { users };
fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));

console.log('Database seeded successfully!');
console.log('\nTest credentials:');
console.log('  Email: user@example.com, Password: password123');
console.log('  Email: admin@example.com, Password: admin123');
