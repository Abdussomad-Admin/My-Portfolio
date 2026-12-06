const fs = require("fs");
const path = require("path");
const root = __dirname;
const output = path.join(root, "dist");
fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });
for (const name of fs.readdirSync(root)) {
  if (["index.html", "app.js", "styles.css"].includes(name) || name.endsWith(".png")) {
    fs.copyFileSync(path.join(root, name), path.join(output, name));
  }
}
console.log("Static portfolio built in dist/");
