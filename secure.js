const express = require("express");
const db = require("./database");

const app = express();

app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
    res.send(`
        <h2>Secure Student Login</h2>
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

    const sql = "SELECT * FROM students WHERE username = ? AND password = ?";

    db.get(sql, [username, password], (err, user) => {
        if (err) {
            return res.status(500).send("Something went wrong.");
        }

        res.send(user ? "Login Successful!" : "Invalid Login!");
    });
});

app.listen(3000, () => {
    console.log("Secure server running at http://localhost:3000");
});
