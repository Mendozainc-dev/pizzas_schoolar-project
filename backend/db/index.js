const path = require("path");
const Database = require("better-sqlite3");
const bcrypt = require("bcryptjs");

const dbFile = path.join(__dirname, "database.sqlite");
const db = new Database(dbFile);

db.pragma("journal_mode = WAL");

const createTables = `
CREATE TABLE IF NOT EXISTS admins (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS admin_tokens (
  token TEXT PRIMARY KEY,
  admin_id INTEGER NOT NULL,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (admin_id) REFERENCES admins(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  customer_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  address TEXT NOT NULL,
  items_json TEXT NOT NULL,
  total REAL NOT NULL,
  status TEXT DEFAULT 'pendiente',
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);
`;

db.exec(createTables);

const ensureDefaultAdmin = () => {
  const stmt = db.prepare("SELECT id FROM admins WHERE username = ?");
  const existing = stmt.get("admin");

  if (!existing) {
    const password = process.env.ADMIN_PASSWORD || "admin123";
    const passwordHash = bcrypt.hashSync(password, 10);
    db.prepare(
      "INSERT INTO admins (username, password_hash) VALUES (?, ?)",
    ).run("admin", passwordHash);
    console.info(
      `[database] Admin user created with username "admin" and password "${password}"`,
    );
  }
};

ensureDefaultAdmin();

module.exports = db;

