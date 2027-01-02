import { doc } from "./_td.mjs";
import { k60 } from "../ky/repeat-2.mjs";
import { lopDang } from "../ky/import.mjs";
import { dangNe } from "../ky/merge.mjs";
import { nenDuong, itDang } from "../ky/grid-layout-9.mjs";
import { nhan } from "../ky/grid-empty-obj-bottom-left.mjs";
import { traiTham, veTham, muon, dong } from "../ky/grid-circle-list.mjs";
const DUR = 1000, TRE = 7, AN = 99, n2 = (n) => +n.toFixed(2);
// Lúc cuốn và lúc bị hất thì dòng thẳng, đổi độ dài liên tục như bản trong khung, cả cặp dòng nghiêng quanh đầu phải (bộ phận q1, q2); từ khung BAT hai dòng thành dáng gợn vẽ sẵn [mép trái lùi, gợn].
const BAT = 30, THAM = { cuon: "20L 5.6, 31S -1.7, 35L -1.9, 43S .3, 50S 0", gon: "30L 0, 34S 1.3, 38S -1, 43S .5, 49S 0" }, NGHIENG = "19L 0, 25S 30, 30F 0";
const cong = (y0) => (v) => {
  if (v[0] === AN) return "M12 12";
  const [e, w] = v, a = 14 + e, l = 20.3333 - a;
  if (!e && !w) return `M14 ${y0}H20.3333`;
  const y = (s) => y0 + 1.27 * w * Math.sin(2 * Math.PI * s) * (1 - 0.3 * s), d = (s) => (y(s + 1e-4) - y(s - 1e-4)) / 2e-4, P = Math.abs(w) < 0.01 ? [0, 1] : [0, 0.5, 1];
  return nenDuong(`M${n2(a)} ${n2(y(0))}` + P.slice(1).map((s, i) => { const r = P[i], k = (s - r) / 3; return `C${n2(a + l * (r + k))} ${n2(y(r) + d(r) * k)} ${n2(a + l * (s - k))} ${n2(y(s) - d(s) * k)} ${n2(a + l * s)} ${n2(y(s))}`; }).join(""));
};
const H = { lan: "7S -1.6, 9L -1.6, 18S 6, 20L 6, 31S -2.3, 34L -2.3, 43S .3, 50S 0", cuon: "7S -.8, 9L -.8, 18S 5.6, 20L 5.6, 31S -1.7, 35L -1.9, 43S 0", day: "9L 0, 18S .6, 20L .6, 31S -.1, 39S 0", cao: "9L 0, 18S .4, 20L .4, 26O -5.3, 31F .3, 35S -.5, 41S 0" };
const hang = { 1: H, 2: { ...muon(TRE, H), cao: nhan(-1, muon(TRE, H).cao) } }, P = {};
for (const i of [1, 2]) {
  const tre = i === 2 ? TRE : 0, F = Object.values(THAM).map((m) => doc("tx", k60(muon(tre, { m }).m), DUR)), t0 = ((BAT + tre) * 50) / 3;
  P[i] = dangNe(DUR, "u" + i, itDang(DUR, (t) => (t < t0 + 1 ? [AN, 0] : F.map((f) => f(t))), 0.4, 0.14), [0.01, 0.01], { tranh: [k60(hang[i].lan)] });
}
// Dòng thẳng tắt đúng lúc dáng cong đầu tiên hiện; dáng cong cuối chính là hình nghỉ nên "yend" không cần bật lại.
const them = (bp) => {
  for (const i of [1, 2]) { Object.assign(bp, P[i].bp); for (const n of "tmp") Object.assign(bp[n + i], { up: "q" + i, op: P[i].bp[`u${i}0`].op.replace("0L 1", "0L 0, 1L 1") }); bp["q" + i] = { o: `20.3333 ${i === 1 ? 7 : 17}`, r: k60(nhan(i === 1 ? 1 : -1, muon(i === 1 ? 0 : TRE, { m: NGHIENG }).m)) }; }
  return { ...bp, yend: { o: "12 12", op: "0L 1, 1L 1, 2L 0" } };
};
const Y = { 1: [5, 9], 2: [15, 19] }, dongTung = (c) => dong(c) + [1, 2].map((i) => lopDang(P[i], (v) => Y[i].map((y) => cong(y)(v)).join(""), "net", c)).join("");
export default {
  y: "Hất thảm: hai vòng lăn cuốn thảm dồn về bên phải, rồi vòng trên bị hất tung vòng cung lên khỏi nóc, vòng dưới tung ngược xuống đáy, kéo mép thảm bay theo, đáp quá về bên trái làm hai dòng gợn sóng rồi phẳng lại",
  spec: traiTham(DUR, hang, them), ve: veTham(dongTung),
};
