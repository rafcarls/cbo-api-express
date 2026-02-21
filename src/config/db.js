const sqlite3 = require("sqlite3").verbose();
const path = require("path");
const dbPath = path.resolve(__dirname, "../../database/cbo.db");
const db = new sqlite3.Database(dbPath);

db.serialize(() => db.run(`CREATE TABLE IF NOT EXISTS ocupacao (codigo TEXT PRIMARY KEY, titulo TEXT NOT NULL)`));

module.exports = db;
