import { khoet } from "./_dung.mjs";
import { nhipGoc, veGoc } from "./chevron-down.mjs";
import { gocTron } from "./circle-chevron-down.mjs";
import { nhipHop, veHop } from "./square-caret-down.mjs";
import { doi } from "./focus.mjs";
// Băng chuyền trong hộp: hai dấu góc giống nhau cách nhau đúng P. Dấu thứ hai bắt đầu ló ở vách trái khi dấu thứ nhất bắt đầu khuất sau vách phải, nên hộp không lúc nào trống và cũng không có hai dấu trọn vẹn cạnh nhau.
export const H = gocTron(0, { n: 2 }), P = 16;
const KHUNG = "M-54-54h132v132h-132z", che = (x1, x2, mau) => `<path fill="${mau}" fill-rule="evenodd" data-part="khung" d="${KHUNG}M${x1}-30V60H${x2}V-30Z"/>`;
/** bang: băng chuyền đi tới (0 tới P); hop: như nhipHop; cu, moi: nhịp mở, uốn cánh của dấu đi ra và dấu đi vào (như nhipGoc). */
export const bangChuyen = (dur, bang, hop, { cu, moi }, nac) => {
  const bo = (ten, up, n) => Object.fromEntries(Object.entries(nhipGoc(ten, H, n, dur)).map(([k, v]) => [k, k === ten ? v : { ...v, up }])), A = bo("g", "cu", cu), { k: _, ...B } = bo("k", "moi", moi), o = H.d.join(" ");
  const K = nhipHop(dur, hop, { ...A, ...B, khung: { o: "12 12" }, cu: { o, tx: bang }, moi: { o, tx: `0L ${-P}, ${doi(bang, (v) => v - P)}` } }, nac);
  const ve = (c) => { const [a, b] = ["g", "k"].map((ten) => veGoc([{ ten, hinh: H, c }]).outline); return a + b.slice(b.indexOf("<path", 2)); };
  const V = veHop(K.hinh, ve, ve(1).replaceAll("currentColor", "#000") + che(4.6667, 19.3333, "#fff")), den = che(3.6667, 20.3333, "#000");
  // Ba style kia: dấu góc khuất dần sau vách, cắt ở giữa nét viền.
  for (const [k, c] of [["outline", 2], ["outline-duo", 1], ["fill-duo", 1]]) V[k] = V[k].slice(0, -ve(c).length) + khoet(den, ve(c), "c");
  return { spec: K.spec, ve: V };
};
export default {
  y: "Băng chuyền: dấu góc ngả về sau lấy đà rồi trượt sang phải lách khuất dần sau vách làm vách cong ra, đúng lúc đó dấu kế tiếp ló ra từ vách trái nối đuôi, hộp bị kéo chồm theo, dấu mới phanh lại xoè cánh, hộp ngồi về",
  ...bangChuyen(900, "160S -1.7, 190L -1.7, 445S 17, 650S 15.7, 800G 16", {
    h: { o: "4.6667 21.3333", tx: "262L 0, 420S 1.25, 455L 1.25, 640S -.35, 780G 0" }, phai: "262L 0, 350S .8, 480S 0",
  }, { cu: { m: "160S 9, 190L 9, 300S -9", c: "190L 0, 290S -6" }, moi: { m: "0L -9, 365L -9, 480S 15, 650S -4, 800S 0", c: "0L -6, 365L -6, 470S 8, 600S 0" } }, 0.16),
};
