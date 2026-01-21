const db = require("./db");

db.exec(`
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT UNIQUE,
  password TEXT,
  role TEXT DEFAULT 'USER'
);

CREATE TABLE IF NOT EXISTS plans (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT,
  price INTEGER
);

CREATE TABLE IF NOT EXISTS orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER,
  plan_id INTEGER,
  status TEXT
);
`);

db.prepare("INSERT OR IGNORE INTO plans VALUES (1,'Start',3)").run();
db.prepare("INSERT OR IGNORE INTO plans VALUES (2,'Pro',8)").run();
db.prepare("INSERT OR IGNORE INTO plans VALUES (3,'Ultra',15)").run();

console.log("DB OK");
