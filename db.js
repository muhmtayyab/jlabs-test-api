const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

const DB_PATH = path.join(__dirname, 'users.json');

function loadDb() {
  try {
    const data = fs.readFileSync(DB_PATH, 'utf8');
    return JSON.parse(data);
  } catch {
    return { users: [] };
  }
}

function saveDb(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

function findUserByEmail(email) {
  const db = loadDb();
  return db.users.find((u) => u.email === email) || null;
}

function initDb() {
  const db = loadDb();
  if (db.users.length === 0) {
    const users = [
      { id: 1, email: 'user@example.com', password: bcrypt.hashSync('password123', 10) },
      { id: 2, email: 'admin@example.com', password: bcrypt.hashSync('admin123', 10) },
    ];
    db.users = users;
    saveDb(db);
    console.log('Database initialized with seed users');
  }
}

module.exports = { loadDb, saveDb, findUserByEmail, initDb };
