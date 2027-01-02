import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { gon } from "./arrow-trend-down.mjs";
import { netNac } from "./redo-2.mjs";
import { gomNac } from "./reuse.mjs";
import { k60 } from "./repeat-2.mjs";
// ===== Dùng chung với sort-obj-top-to-bottom: mũi tên vòng bên trái, hai ô xếp chồng bên phải. Ô dưới là vật mềm, lún hay phồng theo nấc vẽ sẵn nên nét luôn dày 2. =====
const CANH = 6.6667, X = 18.3333, DAY = 21, so = (x) => `${+x.toFixed(2)}`;
/** Ô mềm đứng trên đáy y = 21. k: [thấp đi, bè ra]; phồng cao thì góc tròn hơn. */
const oMem = ([ep, be]) => {
  const h = CANH - ep, w = CANH + be, r = Math.min(2 + 0.5 * Math.max(0, -ep), h / 2, w / 2), a = `a${so(r)} ${so(r)} 0 0 1 `;
  return `M${so(X - w / 2 + r)} ${so(DAY - h)}h${so(w - 2 * r)}${a}${so(r)} ${so(r)}v${so(h - 2 * r)}${a}${so(-r)} ${so(r)}h${so(2 * r - w)}${a}${so(-r)} ${so(-r)}v${so(2 * r - h)}${a}${so(r)} ${so(-r)}Z`;
};
/** ten: mũi tên (gốc ở tâm vòng cung); tren: ô trên; duoi: ô dưới dời, nghiêng; ep, be: ô dưới thấp đi, bè ra mấy đơn vị. Mọi mốc viết bằng số khung 60 Hz. */
export const haiO = (dur, { ten, tren, duoi, ep, be }, sai = 0.3, yen = 0.1) => {
  const E = doc("tx", k60(ep), dur), B = doc("tx", k60(be), dur), kenh = (m) => Object.fromEntries(Object.entries(m).map(([k, v]) => [k, k === "o" ? v : k60(v)]));
  const Z = gomNac(dur, (t) => [E(t), B(t)], [0, 0], (p, q) => Math.max(Math.abs(p[0] - q[0]), Math.abs(p[1] - q[1]) / 2), "n", sai, yen);
  return { nac: Z.nac, spec: spec(dur, { ten: { o: "8.6667 12", ...kenh(ten) }, tren: { o: "18.3333 6.3333", ...kenh(tren) }, duoi: { o: "18.3333 21", ...kenh(duoi) }, ...Object.fromEntries(Object.entries(Z.parts).map(([k, p]) => [k, gon({ ...p, up: "duoi" })])) }, { tron: true }) };
};
const O = (y) => `M17 ${y}H19.6667a2 2 0 0 1 2 2v2.6667a2 2 0 0 1 -2 2H17a2 2 0 0 1 -2 -2v-2.6667a2 2 0 0 1 2 -2Z`;
// Ô đặc là nét cộng ruột, nên trùng khít mảng gốc 8,6667 bo 3.
const dac = (s, c) => s.replaceAll('fill="none"', c === 2 ? "" : 'fill="currentColor"').replaceAll('style="stroke:var(--hi-c2,currentColor)"', 'style="stroke:var(--hi-c2,currentColor);fill:var(--hi-c2,currentColor)"');
const nenNac = (nac) => netNac(nac, "n", oMem, 2).replace(/fill="none"[^>]*?style="[^"]*"/, 'style="fill:var(--hi-c2,currentColor)"');
/** mui, than: nét của mũi tên; phu: ô mang màu phụ ("tren" hay "duoi"). */
export const veHaiO = (nac, { mui, than, phu }) => {
  const ten = (c) => net("ten", mui, c) + net("ten", than, c), tren = (c) => net("tren", O(3), c), duoi = (c) => net("ny", O(14.3333), c) + netNac(nac, "n", oMem, c), T = phu === "tren";
  return {
    outline: tren(T ? 2 : 1) + duoi(T ? 1 : 2) + ten(1), "outline-duo": mo(0.3, ...(T ? [mang("tren", O(3), 2)] : [mang("ny", O(14.3333), 2), nenNac(nac)])) + tren(1) + duoi(1) + ten(1),
    fill: (T ? dac(tren(2), 2) + duoi(1) : tren(1) + dac(duoi(2), 2)) + ten(1), "fill-duo": (T ? mo(0.4, dac(duoi(2), 2)) + dac(tren(1)) : mo(0.4, dac(tren(2), 2)) + dac(duoi(1))) + ten(1),
  };
};
export const HINH = { phu: "tren", mui: "M9 8.6667 12 5.6667 9 2.6667", than: "M12 5.6667h-3.3333c-3.4973 0-6.3333 2.836-6.3333 6.3333h0c0 3.4973 2.836 6.3333 6.3333 6.3333h2.3333" };
const B = haiO(950, {
  ten: { ty: "9S 2.4, 11L 2.4, 19S -1, 25L -1, 40S .2, 50S 0", tx: "9S -.9, 11L -.9, 18S 0, 22L 0, 28S -.7, 42S -.3, 52S 0", r: "9S 8, 11L 8, 19S -19, 22L -19, 38S 2, 50S 0" },
  duoi: { ty: "14.5L 0, 16.5L -1.9, 21O -2.5, 23L -2.5, 32F 0", r: "14.5L 0, 20O 8, 32S 0", tx: "14.5L 0, 20O .4, 32S 0" },
  tren: { ty: "16.4L 0, 22O -1.55, 28L -1.55, 37F 3, 39L 3, 47S -.5, 54S 0", r: "16.4L 0, 23O -5, 36S 0" },
  ep: "31L 0, 33O .7, 34L .7, 37F 1.3, 39L 1.3, 46S -.4, 53S 0", be: "31L 0, 33O .6, 34L .6, 37F 1.3, 39L 1.3, 46S -.3, 53S 0",
});
export default {
  y: "Mũi tên cong là cái xẻng: thụp xuống chân ô dưới rồi xúc hất một phát, ô dưới bay chúi lên húc ô trên bật nẩy khỏi nóc, ô dưới rơi về trước, ô trên rơi phịch lên lưng nó đè lún bẹp, rồi cả hai nhún về chỗ",
  spec: B.spec, ve: veHaiO(B.nac, HINH),
};
