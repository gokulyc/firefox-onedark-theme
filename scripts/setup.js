#!/usr/bin/env node
const fs = require("fs");
const path = require("path");
const readline = require("readline");

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const ask = (q) => new Promise((res) => rl.question(q, res));

(async () => {
  const root = path.resolve(__dirname, "..");
  const src = path.join(root, "src");
  const manifestPath = path.join(src, "manifest.json");

  const name = (await ask("Theme name: ")).trim() || "My Firefox Theme";
  const desc = (await ask("Description: ")).trim() || "A Firefox theme.";
  const author = (await ask("Author: ")).trim() || "Your Name";
  const id = (await ask("Extension id (leave blank to generate): ")).trim() ||
    `{${require("crypto").randomUUID()}}`;

  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  manifest.name = name;
  manifest.description = desc;
  manifest.author = author;
  manifest.browser_specific_settings.gecko.id = id;
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + "\n");

  // update package.json name
  const pkgPath = path.join(root, "package.json");
  const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
  pkg.name = name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + "\n");

  console.log("\nDone. Run `npm run build` to package.");
  rl.close();
})();
