import { createRequire } from "node:module"; const sharp = createRequire(import.meta.url)("sharp"); import fs from "node:fs";
const icons = JSON.parse(fs.readFileSync(new URL("../../src/generated/icons.json", import.meta.url), "utf8"));
const out = process.argv[2]; let n = 0;
for (const i of icons) for (const st of ["outline", "fill"]) {
  const b = i.b[st]; if (!b) continue;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="96" height="96">${b.replace(/var\(--hi-c2,currentColor\)/g, "#000").replace(/currentColor/g, "#000")}</svg>`;
  await sharp(Buffer.from(svg)).flatten({ background: "#fff" }).greyscale().png().toFile(`${out}/${i.n}.${st}.png`); n++;
}
console.log(n);
