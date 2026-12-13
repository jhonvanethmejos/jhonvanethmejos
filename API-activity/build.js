const fs = require("fs");
const path = require("path");

const out = path.join(__dirname, "dist");

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

fs.cpSync(path.join(__dirname, "src"), path.join(out, "src"), {
  recursive: true,
});

for (const file of ["package.json", "package-lock.json"]) {
  const from = path.join(__dirname, file);
  if (fs.existsSync(from)) {
    fs.copyFileSync(from, path.join(out, file));
  }
}

console.log("Build complete -> dist/");
