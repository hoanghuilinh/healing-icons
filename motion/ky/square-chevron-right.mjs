import { khoet } from "./_dung.mjs";
import { nhipGoc, veGoc } from "./chevron-down.mjs";
import { gocTron } from "./circle-chevron-down.mjs";
import { duongHop, nhipHop, roi, veHop } from "./square-caret-down.mjs";
import { lopDang } from "./import.mjs";
// Băng chuyền trong hộp: dấu thứ hai ló ở vách trái khi dấu thứ nhất bắt đầu khuất sau vách phải, dấu cũ khép cánh và nhanh dần để hai đuôi khuất gọn, nên hộp không lúc nào trống và cũng không có hai dấu trọn vẹn cạnh nhau.
export const H = gocTron(0, { n: 2 });
/** cu, moi: dấu đi ra, dấu đi vào { tx, m, c } (như nhipGoc); hop: như nhipHop. Bản nét cắt ở giữa nét viền; Fill Duo cắt theo đúng dáng hộp đang hiện nên vết cắt cong theo vách. */
export const bangChuyen = (dur, hop, cu, moi, nac) => {
  const bo = (ten, up, { tx: _, ...n }) => Object.fromEntries(Object.entries(nhipGoc(ten, H, n, dur)).map(([k, v]) => [k, k === ten ? v : { ...v, up }])), A = bo("g", "cu", cu), { k: _, ...B } = bo("k", "moi", moi), o = H.d.join(" ");
  const K = nhipHop(dur, hop, { ...A, ...B, cu: { o, tx: cu.tx }, moi: { o, tx: moi.tx } }, nac);
  const ve = (c) => { const [a, b] = ["g", "k"].map((ten) => veGoc([{ ten, hinh: H, c }]).outline); return a + b.slice(b.indexOf("<path", 2)); };
  const V = veHop(K.hinh, ve, ve(1).replaceAll("currentColor", "#000")), vach = '<path fill="#000" fill-rule="evenodd" d="M-54-54h132v132h-132zM3.4-30V60H20.6V-30Z"/>', trong = '<path fill="#000" d="M-54-54h132v132h-132z"/>' + lopDang(K.hinh, duongHop(1), "mang", "#fff");
  for (const [k, c, no] of [["outline", 2], ["outline-duo", 1], ["fill-duo", 1]]) V[k] = V[k].slice(0, -ve(c).length) + khoet(k === "fill-duo" ? trong : vach, ve(c), "c");
  return { spec: K.spec, ve: V };
};
export default {
  y: "Băng chuyền: dấu góc ngả về sau lấy đà, khép cánh lao sang phải chui qua vách làm vách cong ra, đúng lúc đó dấu kế tiếp ló ra từ vách trái nối đuôi, hộp bị kéo chồm theo, dấu mới phanh lại xoè cánh, hộp ngồi về",
  ...bangChuyen(900, {
    h: { o: "4.6667 21.3333", tx: "281L 0, 430S 1.25, 465L 1.25, 640S -.35, 780G 0" }, phai: "281L 0, 345S .8, 480S 0",
  }, { tx: `160S -1.7, 190L -1.7, ${roi(190, -1.7, 355, 16, 10)}`, m: "160S 9, 190L 9, 315S -24", c: "190L 0, 290S -6" },
  { tx: "0L -16, 285L -13, 368L -1.8, 455O 1, 480L 1, 650S -.3, 800G 0", m: "0L -9, 365L -9, 480S 15, 650S -4, 800S 0", c: "0L -6, 365L -6, 470S 8, 600S 0" }, 0.16),
};
