import { spec, net, mang } from "./_dung.mjs";
// Dùng chung cho họ grid-*: ba ô ở lưới 2 x 2, ô thứ tư (cột phải) là dấu. "doc" là ô cùng cột với dấu, "ngang" cùng hàng, "cheo" ở góc đối diện.
const VUONG = (x, y, a, r) => `M${x - a + r} ${y - a}H${x + a - r}a${r} ${r} 0 0 1 ${r} ${r}V${y + a - r}a${r} ${r} 0 0 1-${r} ${r}H${x - a + r}a${r} ${r} 0 0 1-${r}-${r}V${y - a + r}a${r} ${r} 0 0 1 ${r}-${r}Z`;
const TRON = (x, y, a) => `M${x} ${y - a}a${a} ${a} 0 1 1 0 ${2 * a}a${a} ${a} 0 1 1 0-${2 * a}Z`;
const HINH = { vuong: [(x, y) => VUONG(x, y, 2.25, 1), (x, y) => VUONG(x, y, 3, 1.75)], tron: [(x, y) => TRON(x, y, 2.5), (x, y) => TRON(x, y, 3.25)] };
/** Tâm ba ô khi dấu ở góc phải, trên (tren: true) hoặc dưới. */
const tam = (tren) => (tren ? { doc: [13, 13], ngang: [5, 5], cheo: [5, 13] } : { doc: [13, 5], ngang: [5, 13], cheo: [5, 5] });
/** Bốn style: phu(màu) là dấu bản nét, phut(màu) là dấu bản tô; o: "vuong" hoặc "tron". */
export const veBaO = (phu, { phut = phu, tren = false, o = "vuong" } = {}) => {
  const ba = (ve, i, ...k) => Object.entries(tam(tren)).map(([n, c]) => ve(n, HINH[o][i](...c), ...k)).join("");
  return {
    outline: ba(net, 0) + phu(2),
    "outline-duo": ba(mang, 0, 2, 'opacity=".3"') + ba(net, 0) + phu(1),
    fill: ba(mang, 1) + phut(2),
    "fill-duo": ba(mang, 1, 2, 'opacity=".4"') + phut(1),
  };
};
/** Ba ô vuông là vật cứng: bị dấu hích thì dạt thẳng ra xa dấu, nghiêng nhẹ, rồi dồn về quá một chút. Ô kề trước, ô chéo sau 60 ms. t: lúc ô kề bắt đầu động (45 đến 60 ms sau khi dấu bung). */
export const datO = (t, tren = false) => {
  const h = tren ? 1 : -1, C = tam(tren);
  const di = (t, x) => `${t}L 0, ${t + 165}S ${x}, ${t + 200}L ${x}, ${t + 375}G ${(-x * 0.16).toFixed(2)}, ${t + 510}G 0`;
  return {
    doc: { o: C.doc.join(" "), ty: di(t, 1.7 * h), r: di(t, -5) },
    ngang: { o: C.ngang.join(" "), tx: di(t, -1.7), r: di(t, 5 * h) },
    cheo: { o: C.cheo.join(" "), tx: di(t + 60, -1.4), ty: di(t + 60, 1.4 * h) },
  };
};
const CONG = "M13 10.25V15.25M15.5 12.75H10.5";
export default {
  y: "Dấu cộng thu lại vặn ngược, bật to xoay một phần tư vòng hích ba ô dạt ra ba phía, hai ô kề dồn về trước, ô chéo về sau",
  spec: spec(860, {
    dau: { o: "13 12.75", deu: 90, r: "150O -28, 180L -28, 420S 97, 600G 88.5, 740G 90", s: "150O .84, 180L .84, 290F 1.05, 400O 1.2, 440L 1.2, 610G .97, 750G 1", tx: "180L 0, 400S -.4, 440L -.4, 610G .05, 750G 0", ty: "180L 0, 400S -.4, 440L -.4, 610G .05, 750G 0" },
    ...datO(235),
  }, { tron: true }),
  ve: veBaO((c) => net("dau", CONG, c)),
};
