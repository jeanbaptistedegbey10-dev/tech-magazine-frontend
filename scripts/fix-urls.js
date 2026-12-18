const fs = require("fs");
const path = require("path");

const files = [
  "D:\\PROJETS\\tech-magazine-frontend\\scripts\\backfill-media.js",
];

for (const file of files) {
  let content = fs.readFileSync(file, "utf8");
  content = content.replace(
    /tech-magazine\.arts-benin\.com\.pantheonsite\.io/g,
    "tech-magazine.arts-benin.com"
  );
  fs.writeFileSync(file, content, "utf8");
  console.log(`Fixed ${file}`);
}