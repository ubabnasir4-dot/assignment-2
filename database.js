const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./students.db");

db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS students (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE,
        password TEXT
    )`);

    db.run(
        "INSERT OR IGNORE INTO students (username, password) VALUES (?, ?)",
        ["student", "12345"]
    );
});

module.exports = db;
