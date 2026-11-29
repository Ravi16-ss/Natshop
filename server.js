const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const root = __dirname;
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
        pathname = "/html/index.html";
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
