const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const root = __dirname;
const accountsFile = path.join(root, "data", "accounts.json");
const mimeTypes = {
    ".avif": "image/avif",
    ".css": "text/css; charset=utf-8",
    ".html": "text/html; charset=utf-8",
    ".jpeg": "image/jpeg",
    ".jpg": "image/jpeg",
    ".js": "text/javascript; charset=utf-8",
    ".png": "image/png",
    ".webp": "image/webp"
};
const port = Number(process.env.PORT) || 3000;

function sendJson(response, statusCode, data) {
    response.writeHead(statusCode, { "Content-Type": "application/json; charset=utf-8" });
    response.end(JSON.stringify(data));
}

function readAccounts() {
    try {
        const accounts = JSON.parse(fs.readFileSync(accountsFile, "utf8"));
        if (!Array.isArray(accounts)) {
            throw new TypeError("Saved accounts must be a list.");
        }
        return accounts;
    } catch (error) {
        if (error.code === "ENOENT") {
            return [];
        }
        throw error;
    }
}

function saveAccounts(accounts) {
    fs.mkdirSync(path.dirname(accountsFile), { recursive: true });
    fs.writeFileSync(accountsFile, JSON.stringify(accounts, null, 2), { mode: 0o600 });
}

http.createServer(function (request, response) {
    response.setHeader("Access-Control-Allow-Origin", "*");
    response.setHeader("Access-Control-Allow-Headers", "Content-Type");
    response.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");

    if (request.method === "OPTIONS") {
        response.writeHead(204);
        response.end();
        return;
    }

    let pathname;
    try {
        pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
    } catch (error) {
        response.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" });
        response.end("Bad request");
        return;
    }

    if (request.method === "POST" && (pathname === "/api/register" || pathname === "/api/login")) {
        let body = "";
        let bodyTooLarge = false;

        request.setEncoding("utf8");
        request.on("data", function (chunk) {
            if (body.length + chunk.length > 10000) {
                bodyTooLarge = true;
                return;
            }
            body += chunk;
        });
        request.on("end", function () {
            if (bodyTooLarge) {
                sendJson(response, 413, { error: "Request data is too large." });
                return;
            }

            let credentials;
            try {
                credentials = JSON.parse(body);
            } catch (error) {
                sendJson(response, 400, { error: "Invalid request data." });
                return;
            }
            if (!credentials || typeof credentials !== "object" || Array.isArray(credentials)) {
                sendJson(response, 400, { error: "Invalid request data." });
                return;
            }

            const name = typeof credentials.name === "string" ? credentials.name.trim() : "";
            const email = typeof credentials.email === "string" ? credentials.email.trim().toLowerCase() : "";
            const password = typeof credentials.password === "string" ? credentials.password : "";
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email) || password.length < 8 || password.length > 128 ||
                (pathname === "/api/register" && (!name || name.length > 100))) {
                sendJson(response, 400, { error: "Please provide valid account details and a password of 8 to 128 characters." });
                return;
            }

            try {
                const accounts = readAccounts();
                const account = accounts.find(function (savedAccount) {
                    return savedAccount.email === email;
                });

                if (pathname === "/api/register") {
                    if (account) {
                        sendJson(response, 409, { error: "An account with this email already exists. Please log in." });
                        return;
                    }

                    const salt = crypto.randomBytes(16);
                    const passwordHash = crypto.scryptSync(password, salt, 64);
                    accounts.push({
                        name: name,
                        email: email,
                        salt: salt.toString("hex"),
                        passwordHash: passwordHash.toString("hex")
                    });
                    saveAccounts(accounts);
                    sendJson(response, 201, { success: true });
                    return;
                }

                if (!account) {
                    sendJson(response, 401, { error: "Email or password is incorrect." });
                    return;
                }

                const salt = Buffer.from(account.salt, "hex");
                const savedHash = Buffer.from(account.passwordHash, "hex");
                if (savedHash.length === 0) {
                    sendJson(response, 500, { error: "Saved account data is invalid." });
                    return;
                }
                const submittedHash = crypto.scryptSync(password, salt, savedHash.length);
                if (!crypto.timingSafeEqual(savedHash, submittedHash)) {
                    sendJson(response, 401, { error: "Email or password is incorrect." });
                    return;
                }

                sendJson(response, 200, { success: true });
            } catch (error) {
                console.error("Account request failed:", error);
                sendJson(response, 500, { error: "Unable to process the account request. Please try again." });
            }
        });
        return;
    }

    if (request.method === "POST" && pathname === "/api/contact") {
        let body = "";

        request.setEncoding("utf8");
        request.on("data", function (chunk) {
            body += chunk;
            if (body.length > 100000) {
                request.destroy();
            }
        });
        request.on("end", function () {
            let message;
            try {
                message = JSON.parse(body);
            } catch (error) {
                response.writeHead(400, { "Content-Type": "application/json; charset=utf-8" });
                response.end(JSON.stringify({ error: "Invalid request data." }));
                return;
            }

            const name = typeof message.name === "string" ? message.name.trim() : "";
            const email = typeof message.email === "string" ? message.email.trim() : "";
            const phone = typeof message.phone === "string" ? message.phone.trim() : "";
            const subject = typeof message.subject === "string" ? message.subject.trim() : "";
            const text = typeof message.message === "string" ? message.message.trim() : "";
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!name || !emailPattern.test(email) || !subject || !text) {
                response.writeHead(400, { "Content-Type": "application/json; charset=utf-8" });
                response.end(JSON.stringify({ error: "Please provide your name, email, subject, and message." }));
                return;
            }

            const submission = {
                id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
                name,
                email,
                phone,
                subject,
                message: text,
                createdAt: new Date().toISOString()
            };

            fs.appendFile(path.join(root, "contact-messages.json"), JSON.stringify(submission) + "\n", function (error) {
                if (error) {
                    response.writeHead(500, { "Content-Type": "application/json; charset=utf-8" });
                    response.end(JSON.stringify({ error: "Unable to save your message." }));
                    return;
                }

                response.writeHead(201, { "Content-Type": "application/json; charset=utf-8" });
                response.end(JSON.stringify({ success: true }));
            });
        });
        return;
    }

    if (request.method !== "GET" && request.method !== "HEAD") {
        response.writeHead(405, { "Content-Type": "text/plain; charset=utf-8" });
        response.end("Method not allowed");
        return;
    }

    if (pathname === "/") {
        response.writeHead(302, { Location: "/html/index.html" });
        response.end();
        return;
    }

    const filePath = path.resolve(root, "." + pathname);
    if (filePath !== root && !filePath.startsWith(root + path.sep)) {
        response.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
        response.end("Forbidden");
        return;
    }

    fs.readFile(filePath, function (error, content) {
        if (error) {
            const status = error.code === "ENOENT" || error.code === "EISDIR" ? 404 : 500;
            response.writeHead(status, { "Content-Type": "text/plain; charset=utf-8" });
            response.end(status === 404 ? "Not found" : "Unable to read file");
            return;
        }

        response.writeHead(200, {
            "Content-Type": mimeTypes[path.extname(filePath).toLowerCase()] || "application/octet-stream"
        });
        response.end(request.method === "HEAD" ? undefined : content);
    });
}).listen(port, "127.0.0.1", function () {
    console.log("NatShop is running at http://localhost:" + port);
});
