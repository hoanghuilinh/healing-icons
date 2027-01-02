import { spec, net, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { khung } from "./file.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { giuNac } from "./open-external.mjs";
// ===== Hai viên gạch xếp chồng: ô trên rơi đập lên ô dưới, hai ô bẹp bè ra bằng toạ độ (nét luôn dày 2), đáy mỗi ô là gốc =====
const n = (x) => `${+x.toFixed(2) + 0}`.replace(/^(-?)0\./, "$1."), DAY = [9.6667, 20.3333], CAO = (p) => 6 - 1.5 * p, RONG = (p) => 3 + 1.05 * p;
/** Ô thứ i, bẹp p. ngang: vẽ sẵn lệch ngược một phần tư vòng quanh tâm ô, dùng khi bộ phận mang nó đã xoay đủ 90 độ, nên ô vẫn bẹp theo chiều đứng. */
const o = (i) => ([p, ngang]) => {
  const w = RONG(p), h = CAO(p), r = Math.min(1.5 + 1.1 * Math.max(0, p), h / 2), C = DAY[i] - 3, x = 6.6667 - w + r, y = DAY[i] - h, e = (a, b) => (ngang ? [b, -a] : [a, b]), di = (a, b) => { const [u, v] = e(a, b); return Math.abs(v) < 1e-6 ? `h${n(u)}` : `v${n(v)}`; }, bo = (a, b, doc) => `q${[...e(...(doc ? [0, b] : [a, 0])), ...e(a, b)].map(n).join(" ").replace(/ -/g, "-")}`;
  const [X, Y] = e(x - 6.6667, y - C);
  return `M${n(6.6667 + X)} ${n(C + Y)}${di(2 * (w - r), 0)}${bo(r, r)}${di(0, h - 2 * r)}${bo(-r, r, 1)}${di(2 * (r - w), 0)}${bo(-r, -r)}${di(0, 2 * r - h)}${bo(r, -r, 1)}Z`;
};
/** roi, lun: mốc ô trên, ô dưới dời xuống; bep: [trên, dưới] mốc bẹp; xoay: ô trên xoay; khe: khe nhỏ nhất giữa hai ô; d0: dòng trên trĩu theo; d1: dòng dưới bị hích. */
export const gachRoi = (dur, { roi, lun, bep, xoay, khe = 0.8, d0, d1 }) => {
  const R = doc("ty", roi, dur), L = doc("ty", lun, dur), B = bep.map((m) => doc("tx", m, dur));
  // Ô trên không bao giờ vào gần ô dưới hơn `khe`, tính cả dáng trước và dáng sau của ô dưới.
  const cao = (t) => Math.max(...[-18, -9, 0, 9, 18].map((e) => CAO(B[1](Math.max(0, t + e))))) + 0.08, Y = (t) => (t < 1 || t > dur - 1 ? 0 : Math.min(R(t), 8.6667 + L(t) - cao(t) - khe));
  const nhom = { o0: khung(dur, "6.6667 6.6667", undefined, (t) => ({ ty: Y(t) })), o1: { o: "6.6667 20.3333", ty: lun } };
  if (xoay) Object.assign(nhom.o0, { r: xoay, deu: 90 });
  const P = [0, 1].map((i) => dangNe(dur, `p${i}x`, ((g) => (t) => { const [p] = g(t); return [p, +(!i && !!xoay && p !== 0)]; })(giuNac(dur, (t) => [B[i](t)], [0.08])), [0.01, 1], { up: `o${i}`, tranh: [i ? lun : nhom.o0.ty] }));
  const hai = (k, c) => lopDang(P[0], o(0), k, c) + lopDang(P[1], o(1), k, c), dong = (c) => net("d0", "M13.6667 7H20.3333", c) + net("d1", "M13.6667 17H20.3333", c);
  return { Y, spec: spec(dur, { ...P[0].bp, ...P[1].bp, ...nhom, d0: { o: "20.3333 7", ...d0 }, d1: { o: "20.3333 17", ...d1 } }, { tron: true }), ve: { outline: hai("net") + dong(2), "outline-duo": mo(0.3, hai("mang", 2)) + hai("net") + dong(1), fill: hai("dac") + dong(2), "fill-duo": mo(0.4, dong(2)) + hai("dac") } };
};
const { Y, ...moi } = gachRoi(900, {
  roi: "130S -1.2, 155L -1.2, 290F 2.6, 365L 9, 400L 9, 560O -1, 720S .25, 840S 0", lun: "290L 0, 350O 1.3, 400L 1.3, 560S -.35, 720S 0",
  bep: ["150L 0, 200S -.2, 286L -.2, 352O 1, 395L 1, 530S -.3, 690S .12, 810S 0", "288L 0, 352O 1, 400L 1, 550S -.25, 700S 0"],
  d0: { r: "265L 0, 400O -13, 435L -13, 590S 5, 740S -1.5, 860S 0" },
  d1: { tx: "325L 0, 400O 1.5, 440L 1.5, 610S -.35, 760S 0", r: "325L 0, 400O 5, 560S -2, 720S 0" },
});
export default { y: "Xếp gạch: ô trên nhún lên rồi rơi nện xuống ô dưới, hai ô bẹp bè ra sát nhau, sườn ô dưới hích dòng dưới bật sang phải, dòng trên mất chỗ tựa trĩu xuống, rồi hai ô nẩy về hàng của mình", ...moi };
export { Y };
