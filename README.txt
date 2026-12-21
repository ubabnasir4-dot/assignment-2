CAMPUSCONNECT - ASSIGNMENT 2

FILES
- database.js: creates the SQLite database and a sample student.
- insecure.js: intentionally unsafe login example for local testing only.
- secure.js: login protected with a parameterized SQL query.
- upload.js: image upload with type, size, unique filename and file-signature checks.
- private_uploads: private storage folder. It is not served as a public static folder.

REQUIREMENTS
Node.js installed.

INSTALL
Open PowerShell in this folder and run:
npm install

TASK 1: INSECURE LOGIN
Run:
npm run insecure
Open http://localhost:3000
Sample login:
Username: student
Password: 12345
Stop the server with Ctrl+C before starting another one.

TASK 1: SECURE LOGIN
Run:
npm run secure
Open http://localhost:3000
Use the same sample login. Try a wrong password too.

TASK 2: FILE UPLOAD
Run:
npm run upload
Open http://localhost:3000
Test:
1. A JPG or PNG image smaller than 2 MB should upload.
2. A PDF/TXT file should be rejected.
3. An image larger than 2 MB should be rejected.

SCREENSHOTS TO TAKE
1. Insecure login page and normal test.
2. Secure login success.
3. Secure login with incorrect password.
4. Successful JPG/PNG upload.
5. Rejected unsupported file.
6. Rejected oversized file.

IMPORTANT
The insecure login is intentionally vulnerable and must only be run locally for the assignment.
The sample uses plain-text passwords to keep the SQL injection demonstration simple. A real application must hash passwords (for example, with bcrypt), use HTTPS, and add proper authentication/session protections.
The upload checks MIME type and file signature, but a production system should also decode/re-encode images, scan uploads where appropriate, and enforce authorization before allowing uploads or downloads.
The private_uploads folder is not exposed through Express static hosting.
