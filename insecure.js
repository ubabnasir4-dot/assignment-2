const express = require("express");
const db = require("./database");

const app = express();

app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
    res.send(`
        <h2>Insecure Student Login (Testing Only)</h2>
        <form method="POST" action="/login">
            <input name="username" placeholder="Username" required>
            <input name="password" type="password" placeholder="Password" required>
            <button type="submit">Login</button>
        </form>
    `);
});

app.post("/login", (req, res) => {
    const username = String(req.body.username || "");
    const password = String(req.body.password || "");

    // Intentionally unsafe: user input is joined directly into SQL.
    const sql = `SELECT * FROM students
                 WHERE username = '${username}'
                 AND password = '${password}'`;

    db.get(sql, (err, user) => {
        if (err) {
            return res.status(500).send("Database error: " + err.message);
        }

        res.send(user ? "Login Successful!" : "Invalid Login!");
    });
});

app.listen(3000, () => {
    console.log("Insecure server running at http://localhost:3000");
});
