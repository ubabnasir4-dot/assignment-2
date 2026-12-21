const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const crypto = require("crypto");

const app = express();
const uploadFolder = path.join(__dirname, "private_uploads");

if (!fs.existsSync(uploadFolder)) {
    fs.mkdirSync(uploadFolder, { recursive: true });
}

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadFolder);
    },
    filename: (req, file, cb) => {
        const extension = path.extname(file.originalname).toLowerCase();
        cb(null, crypto.randomUUID() + extension);
    }
});

const upload = multer({
    storage,
    limits: { fileSize: 2 * 1024 * 1024 },
    fileFilter: (req, file, cb) => {
        const allowed = ["image/jpeg", "image/png"];
        if (allowed.includes(file.mimetype)) {
            cb(null, true);
        } else {
            cb(new Error("Only JPG and PNG images are allowed."));
        }
    }
});

app.get("/", (req, res) => {
    res.send(`
        <h2>CampusConnect Profile Picture Upload</h2>
        <p>Choose a JPG or PNG image. Maximum size: 2 MB.</p>
        <form action="/upload" method="POST" enctype="multipart/form-data">
            <input type="file" name="picture" accept=".jpg,.jpeg,.png" required>
            <button type="submit">Upload Picture</button>
        </form>
    `);
});

app.post("/upload", (req, res) => {
    upload.single("picture")(req, res, (err) => {
        if (err) {
            const message = err.code === "LIMIT_FILE_SIZE"
                ? "File is too large. Maximum size is 2 MB."
                : err.message;
            return res.status(400).send("Upload rejected: " + message);
        }

        if (!req.file) {
            return res.status(400).send("Please select an image.");
        }

        // Check the actual file signature, not only the supplied MIME type.
        const buffer = Buffer.alloc(8);
        const fd = fs.openSync(req.file.path, "r");
        const bytesRead = fs.readSync(fd, buffer, 0, 8, 0);
        fs.closeSync(fd);

        const isJpeg = bytesRead >= 3 &&
            buffer[0] === 0xFF && buffer[1] === 0xD8 && buffer[2] === 0xFF;
        const isPng = bytesRead >= 8 &&
            buffer.equals(Buffer.from([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A]));

        if (!isJpeg && !isPng) {
            fs.unlink(req.file.path, () => {});
            return res.status(400).send("Upload rejected: file content is not a valid JPG or PNG image.");
        }

        res.send("Profile picture uploaded successfully!");
    });
});

app.listen(3000, () => {
    console.log("Upload server running at http://localhost:3000");
});
