import { spec, doc } from "./_td.mjs";
import goc from "../ky/eye.mjs";
const DUR = 1060, G = "12 12", CO = `0L 1, ${DUR}L 1`;
// Độ mở của mí (1 là hình nghỉ, -.5 là mí trên sụp quá khoé mắt, gặp mí dưới thành một vệt). Cách ghép mí như bản trong khung.
const tren = doc("sy", "40L 1, 200S -.5, 265L -.5, 430S 1.36, 540L 1.33, 690S .62, 860S 1.05, 980S 1", DUR), duoi = doc("sy", "40L 1, 200S .5, 265L .5, 430S 1.16, 540L 1.14, 690S .84, 860S 1.02, 980S 1", DUR);
// Bỏ mốc nằm trên đường thẳng nối hai mốc kề (lệch dưới .002) cho nhẹ dữ liệu.
const gon = (s) => {
  const p = s.split(", ").map((x) => x.split("L ").map(Number)), ra = [p[0]];
  for (let i = 0; i < p.length - 1; ) {
    let j = i + 1;
    while (j + 1 < p.length && p.slice(i + 1, j + 1).every(([x, v]) => Math.abs(p[i][1] + ((p[j + 1][1] - p[i][1]) * (x - p[i][0])) / (p[j + 1][0] - p[i][0]) - v) < 0.002)) j++;
    ra.push(p[(i = j)]);
  }
  return ra.map(([x, v]) => `${x}L ${v}`).join(", ");
};
/** Lúc độ mở của mí trên đi qua k, trong khoảng a đến b. */
const doi = (a, b, k) => { for (let i = 0; i < 30; i++) { const m = (a + b) / 2; if (tren(m) < k === tren(a) < k) a = m; else b = m; } return +a.toFixed(2); };
const NG = 0.12, TR = -0.158, duong = (x) => Math.max(x, 0), am = (x) => Math.min(x, 0);
// Ngoài lưới 16,5 ms phải có mốc đúng lúc từng mép mí đổi dấu (0, TR, NG); thiếu thì phần che của mí nhắm còn sót lại, xé một khe ngang qua mắt.
const LUOI = [...new Set([...Array.from({ length: 65 }, (_, i) => +((DUR * i) / 64).toFixed(2)), ...[0, -TR / (1 - TR), -NG / (1 - NG)].flatMap((k) => [doi(40, 200, k), doi(265, 430, k)])])].sort((a, b) => a - b);
const co = (m, a, chan = (x) => x) => gon(LUOI.map((t) => `${t}L ${+chan(m(t) * (1 - a) + a).toFixed(3)}`).join(", "));
/** Hiện trong lúc độ mở của mí trên dưới k. */
const khi = (k) => { const a = doi(40, 200, k), b = doi(265, 430, k); return `0L 0, ${a}L 0, ${a + 0.6}L 1, ${b - 0.6}L 1, ${b}L 0, ${DUR}L 0`; };
// Hình gốc tô trong ô 24 x 24; mắt nhảy lên cao nên nới ô tô ra cho mí không bị cắt, nhưng luôn nằm trong vùng mặt nạ (-12 đến 36) để mép ô không hằn thành vệt.
// Nửa trên của lòng mắt thò thêm một lưỡi xuống dưới nửa dưới: mí khép vừa thì chỗ chồng vẫn hơn một điểm ảnh, không hằn vệt xám giữa mắt ở 24 px.
const noi = (s) => s.replaceAll("M0 0h24v24H0z", "M-3-7h30v37h-30z").replace(/ 12\.5333H([\d.]+)Z/g, " 12.5333H17V14.2H7V12.5333H$1Z");
export default {
  y: "Mắt buồn ngủ gục xuống, hai mí dính thành một vệt, rồi giật mình bật nhảy lên khỏi khung, hai mí mở toang, con ngươi giãn to, mắt rơi về chớp nhẹ một cái",
  spec: spec(DUR, {
    root: { o: G, ty: "40L 0, 200S 1.3, 265L 1.3, 425S -4.3, 540S -4, 710F .6, 860S 0" },
    o: { o: G, sy: co(tren, NG, duong) }, od: { o: G, sy: co(duoi, NG) }, i: { o: G, sy: co(tren, TR, duong) }, id: { o: G, sy: co(duoi, TR) },
    ov: { o: G, sy: co(tren, 0, duong), ty: `0L -1, ${DUR}L -1`, op: khi(0.4) }, vt: { o: G, op: khi(0.4) },
    os: { o: G, sy: co(tren, 0, am), ty: `0L -1, ${DUR}L -1`, op: CO }, rs: { o: G, sy: co(tren, 0, am), op: CO },
    is: { o: G, sy: co(tren, TR, am), op: CO }, iv: { o: G, sy: co(tren, 0, am), ty: `0L 1, ${DUR}L 1`, op: CO }, vd: { o: G, op: khi(0) },
    nghi: { o: G, op: `0L 1, 5L 1, 6L 0, ${DUR - 9}L 0, ${DUR - 8}L 1, ${DUR}L 1` }, chay: { o: G, op: `5L 0, 6L 1, ${DUR - 9}L 1, ${DUR - 8}L 0` },
    mat: { o: G, ty: "40L 0, 200S 2.4, 265L 2.4, 450S -1.2, 540S -1, 710S 1, 880S 0", s: "40L 1, 200S .92, 265L .92, 440S 1.2, 540L 1.2, 720S .98, 900S 1" },
  }, { tron: true }),
  ve: Object.fromEntries(Object.entries(goc.ve).map(([k, s]) => [k, noi(s)])),
};
