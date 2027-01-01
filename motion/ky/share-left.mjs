import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { gon, gonMoc, nutCua } from "./arrow-trend-down.mjs";
import { netNac } from "./redo-2.mjs";
import { gomNac } from "./reuse.mjs";
// ===== Mũi tên cong là cái cần: cán cắm trong hộp, thân vẽ sẵn theo nấc nên nét luôn dày 2, đầu mũi dính ở ngọn và chạy liên tục =====
const so = (n) => +n.toFixed(1), RAD = Math.PI / 180, CUNG = (5.3333 * Math.PI) / 2, THANG = 4.6667, GOC = [12.3333, 12], NGON = [2.3333, 6.6667];
/** [x, y, nga, cuon, ru, dai]: cán dời x y, ngả nga độ (dương là ngửa sang phải), phần cong cuộn cuon độ (90 lúc nghỉ), đoạn ngọn rủ thêm ru độ, dai: dài bao nhiêu lần. */
const can = ([x, y, nga, cuon, ru, dai], ngan = 0) => {
  let p = [GOC[0] + x, GOC[1] + y], h = nga * RAD; const D = [p], R = [];
  for (const [l, g] of [[CUNG * dai, cuon * RAD], [THANG * dai - ngan, ((ru * (THANG * dai - ngan)) / (THANG * dai)) * RAD]]) {
    const k = h - g, c = Math.abs(g) < 1e-4 ? l : (2 * l * Math.sin(g / 2)) / g, m = (h + k) / 2;
    p = [p[0] + c * Math.sin(m), p[1] - c * Math.cos(m)]; h = k; D.push(p); R.push([Math.abs(g) < 0.02 ? 0 : l / Math.abs(g), g]);
  }
  return { D, R, ngon: p, g: -(h / RAD) };
};
const P = (p) => p.map(so).join(" "), duong = (k) => { const { D, R } = can(k, 0.9); return `M${P(D[0])}` + R.map(([r, g], i) => (r ? `A${so(r)} ${so(r)} 0 0 ${g > 0 ? 0 : 1} ${P(D[i + 1])}` : `L${P(D[i + 1])}`)).join(""); };
const KENH = ["x", "y", "nga", "cuon", "ru", "dai"], NGHI = [0, 0, 0, 90, 0, 1], xa = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
/** Mốc viết lệch so với lúc nghỉ (dai viết theo lần, nghỉ là 0). cau: { x, y, nga, cuon, ru, dai }; gat: đầu mũi gật thêm (độ, dương theo kim đồng hồ); hop: kênh của hộp, xoay quanh giữa đáy. */
export const quangCan = (dur, { cau, gat = "1L 0", hop }, sai = 0.3, yen = 0.1) => {
  const f = KENH.map((k, i) => { const g = cau[k] ? doc("tx", cau[k], dur) : () => 0; return (t) => NGHI[i] + g(t); }), at = (t) => f.map((g) => g(t)), G = doc("tx", gat, dur), nut = nutCua(...Object.values(cau), gat);
  const Z = gomNac(dur, at, NGHI, (p, q) => { const a = can(p).D, b = can(q).D; return Math.max(...a.map((v, i) => xa(v, b[i]))); }, "n", sai, yen);
  const nho = new Map(), D = (t) => { if (!nho.has(t)) nho.set(t, can(at(t))); return nho.get(t); };
  return { nac: Z.nac, spec: spec(dur, {
    hop: gon({ o: "12.6667 21.3333", ...hop }), ...Z.parts,
    dau: gon({ o: NGON.join(" "), tx: gonMoc((t) => D(t).ngon[0] - NGON[0], dur, 0.04, nut, 0, 2), ty: gonMoc((t) => D(t).ngon[1] - NGON[1], dur, 0.04, nut, 0, 2), r: gonMoc((t) => 90 - D(t).g + G(t) - 0, dur, 0.5, nut, 0, 1) }),
  }, { tron: true }) };
};
const HOP = "M5 14.3333V17.6667C5 19.14 6.1933 20.3333 7.6667 20.3333H17.6667C19.14 20.3333 20.3333 19.14 20.3333 17.6667V7.6667C20.3333 6.1933 19.14 5 17.6667 5H13", MUI = "M6.6667 2.3333 2.3333 6.6667 6.6667 11", THAN = "M2.6667 6.6667H7C9.9453 6.6667 12.3333 9.0547 12.3333 12";
const NEN = "M20.3333 17.7733V7.8933C20.3333 6.4795 19.1872 5.3333 17.7733 5.3333L7.8933 5.3333C6.4795 5.3333 5.3333 6.4795 5.3333 7.8933V17.7733C5.3333 19.1872 6.4795 20.3333 7.8933 20.3333H17.7733C19.1872 20.3333 20.3333 19.1872 20.3333 17.7733Z";
const HOPF = "M17.6667 4h-4.6667c-.552 0-1 .448-1 1s.448 1 1 1h4.6667c.9187 0 1.6667.748 1.6667 1.6667v10c0 .9187-.748 1.6667-1.6667 1.6667H7.6667c-.9187 0-1.6667-.748-1.6667-1.6667v-3.3333c0-.552-.448-1-1-1s-1 .448-1 1v3.3333c0 2.0227 1.644 3.6667 3.6667 3.6667h10c2.0227 0 3.6667-1.644 3.6667-3.6667V7.6667c0-2.0227-1.644-3.6667-3.6667-3.6667Z";
const KHOI = "M4.6667 8.3333V17.6667C4.6667 19.6893 6.3107 21.3333 8.3333 21.3333H17.6667C19.6893 21.3333 21.3333 19.6893 21.3333 17.6667V8.3333C21.3333 6.3107 19.6893 4.6667 17.6667 4.6667H8.3333C6.3107 4.6667 4.6667 6.3107 4.6667 8.3333Z";
export const veCan = (nac) => {
  const ten = (c) => net("ny", THAN, c) + netNac(nac, "n", duong, c) + net("dau", MUI, c);
  return { outline: net("hop", HOP) + ten(2), "outline-duo": mang("hop", NEN, 2, 'opacity=".3"') + net("hop", HOP) + ten(1), fill: mang("hop", HOPF) + ten(2), "fill-duo": mang("hop", KHOI, 2, 'opacity=".4"') + ten(1) };
};
// ===== share-left =====
const DUR = 950, B = quangCan(DUR, {
  cau: {
    x: "200S .9, 283.333L .9, 400S 0", y: "200S 1.5, 300L 1.5, 400S 0", nga: "200S 14, 250L 14, 400S -11, 466.667L -11, 633.333S 2, 783.333S 0",
    cuon: "200S -8, 250L -8, 300S -10, 416.667S 6, 466.667L 6, 633.333S -4, 783.333S 0", ru: "200S -4, 250L -4, 300S -5, 433.333S 11, 483.333L 11, 650S -4, 800S 0",
  },
  hop: { r: "200S 6.5, 283.333L 6.5, 433.333S -7, 483.333L -7, 650S 1.5, 800S 0" },
});
export default {
  y: "Mũi tên cong là cần câu: thụp cán xuống, ngả ngọn ngửa vào trong hộp, hộp ngả theo ra sau, rồi quăng mạnh sang trái, ngọn cần vút qua rủ xuống, hộp bị giật chúi theo, rồi cần nảy lên về chỗ",
  spec: B.spec, ve: veCan(B.nac),
};
