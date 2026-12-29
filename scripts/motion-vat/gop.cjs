/* eslint-disable @typescript-eslint/no-require-imports */
// Ghép vài dải khung hình thành một ảnh để xem một lượt: node scripts/motion-vat/gop.cjs <ra.png> <a.png> <b.png> ...
const sharp = require("sharp");
(async () => {
  const [ra, ...f] = process.argv.slice(2), im = await Promise.all(f.map((x) => sharp(x).metadata()));
  let y = 0; const w = Math.max(...im.map((i) => i.width));
  const lop = im.map((i, k) => { const top = y; y += i.height + 6; return { input: f[k], left: 0, top }; });
  await sharp({ create: { width: w, height: y, channels: 3, background: "red" } }).composite(lop).png().toFile(ra); console.log(w, y);
})();
