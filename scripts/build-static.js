const fs = require("node:fs");
const path = require("node:path");

const projectRoot = path.resolve(__dirname, "..");
const outputDirectory = path.join(projectRoot, "dist");
const publicDirectories = ["Css", "Image", "Javascript", "html", "icons"];

fs.rmSync(outputDirectory, { recursive: true, force: true });
fs.mkdirSync(outputDirectory, { recursive: true });

for (const directory of publicDirectories) {
    fs.cpSync(
        path.join(projectRoot, directory),
        path.join(outputDirectory, directory),
        { recursive: true }
    );
}

fs.copyFileSync(
    path.join(projectRoot, "index.html"),
    path.join(outputDirectory, "index.html")
);
