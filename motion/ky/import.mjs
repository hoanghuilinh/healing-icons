import { spec, net, khoet, den, mang, mo, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { doc } from "../ky-td/_td.mjs";
import { tenKeo, veTen } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
import { dac } from "./export.mjs";
import { nacHinh } from "./follow-obj-down.mjs";
// ===== Dùng chung: cuốn dáng (import, install; dành cho các vật mềm đổi dáng khác) =====
// f(t) trả mảng số của dáng ở ms t, buoc là nấc làm tròn từng số. Mỗi khung hình hiện đúng một dáng vẽ liền, đổi dáng bằng nacHinh nên không nháy ở 60, 120, 144 Hz.
// them: { o, up, tranh } (tranh: mốc của bộ phận mang nó). Trả { bp, hinh: [[bộ phận, số]...] }; hinh[0] là dáng nghỉ. Vẽ: veDang(P, (số, bộ phận, thêm) => net(bộ phận, đường(số), 1, thêm)).
export const dangDoi = (dur, ten, f, buoc, { o = "12 12", up, tranh = [] } = {}) => {
  const M = nacHinh(dur, (t) => { const v = f(t).map((x, i) => +(Math.round(x / buoc[i]) * buoc[i]).toFixed(3) + 0); return [v.join(" "), v]; }, tranh);
  return { bp: Object.fromEntries(M.map(([, , op], i) => [ten + i, { o, ...(up ? { up } : {}), ...(M.length > 1 ? { op } : {}) }])), hinh: M.map(([, v], i) => [ten + i, v]) };
};
export const veDang = (P, ve) => P.hinh.map(([part, v], i) => ve(v, part, i ? AN : "")).join("");
// ===== import: miệng giếng =====
const X = 4.3333, Y1 = 9, Y2 = 21.6667, R = 2.6667, s = (n) => `${+n.toFixed(2)}`.replace(/^(-?)0\./, "$1."), RAD = Math.PI / 180;
const T = { chop: [12, 17.6667], canh: [[16, 13.6667], [8, 13.6667]], duoi: [12, 2.3333] };
/** mo: miệng nới ra mỗi bên; no: hai vách phình (âm là thóp); vong: đáy võng. Vách và đáy là cung tròn nối liền hướng với bốn góc bo. kin: khép kín cho mảng tô, tren: mép trên hạ xuống. */
const gieng = ([mo_, no, vong], kin = false, tren = 0) => {
  const g = (b, day) => (Math.atan((2 * b) / day) * 2) / RAD, c1 = [X + R, Y1 + R + tren], c2 = [X + R, Y2 - R], pv = g(no, c2[1] - c1[1]), pd = g(vong, 24 - 2 * X - 2 * R), P = (c, a) => [c[0] + R * Math.cos(a * RAD), c[1] + R * Math.sin(a * RAD)], soi = ([x, y]) => [24 - x, y], w = ([x, y]) => `${s(x)} ${s(y)}`;
  const cung = (p, q, b) => (Math.abs(b) < 0.2 ? `L${w(q)}` : `A${s(Math.hypot(q[0] - p[0], q[1] - p[1]) / 2 / Math.sin(Math.abs(b) * RAD))} ${s(Math.hypot(q[0] - p[0], q[1] - p[1]) / 2 / Math.sin(Math.abs(b) * RAD))} 0 0 ${b > 0 ? 0 : 1} ${w(q)}`), bo = (q) => `A2.67 2.67 0 0 0 ${w(q)}`;
  const y = Y1 + tren, goc = [X + R, y], moi = [Math.max(X + 4 - mo_, X + R + 0.02), y], a = P(c1, 180 + pv), b = P(c2, 180 - pv), c = P(c2, 90 + pd);
  return `M${kin ? w(goc) : w(moi) + "L" + w(goc)}${bo(a)}${cung(a, b, pv)}${bo(c)}${cung(c, soi(c), pd)}${bo(soi(b))}${cung(soi(b), soi(a), pv)}${bo(soi(goc))}${kin ? "Z" : "L" + w(soi(moi))}`;
};
/** moc: mo, no, vong, nhay (cả giếng nhấc, dương là xuống); ten: mốc mũi tên. */
export const thaGau = (dur, moc, ten) => {
  const f = ["mo", "no", "vong"].map((k) => doc("tx", moc[k], dur)), P = dangDoi(dur, "h", (t) => f.map((g) => g(t)), [0.4, 0.25, 0.2], { up: "hop", tranh: moc.nhay.split(",").map(parseFloat) });
  const to = (c) => veDang(P, (v, p, a) => dac(p, gieng(v, true), c, a)), denN = (p, d, a) => netDen(p, d, 2, a);
  const vien = veDang(P, (v, p, a) => net(p, gieng(v), 1, a));
  return {
    spec: spec(dur, { ...P.bp, hop: { o: "12 21.6667", ty: moc.nhay }, ...nhe(tenKeo(dur, T, ten)) }, { tron: true }),
    ve: {
      outline: vien + veTen(T, 2),
      "outline-duo": mo(0.3, veDang(P, (v, p, a) => mang(p, gieng(v, true, 0.3333), 2, a))) + vien + veTen(T, 1),
      fill: khoet(veTen(T, 1, denN), to(1), "f") + khoet(den("hop", "M-40 8.0333H64V64H-40Z"), veTen(T, 2), "g"),
      "fill-duo": mo(0.4, to(2)) + veTen(T, 1),
    },
  };
};
export default {
  y: "Đầu mũi tên như chiếc gầu: dây giữ ở trên cuộn nó lên tận miệng giếng, miệng hộp nới ra cho nó lọt, rồi dây thả tuột, gầu lao xuống dộng đáy, đáy võng và vách phình dội một tiếng lớn, gầu nẩy lên dộng thêm một tiếng nhỏ rồi treo yên",
  ...thaGau(940, {
    mo: "30L 0, 130S 1.25, 275L 1.25, 375S 0", no: "190S -.6, 322L -.6, 395O 1.2, 425L 1.2, 530S -.6, 618L -.4, 660O .8, 790S -.2, 880G 0",
    vong: "322L 0, 395O 1.2, 425L 1.2, 530S -.6, 618L -.15, 660O .75, 790S 0", nhay: "190S -.35, 322L -.35, 395O 0",
  }, {
    mui: "190S -7.2, 220L -7.2, 322F 1.75, 395O 2.9, 425L 2.9, 530S -1.5, 618F 1.6, 660O 2.4, 800S -.25, 895G 0", cup: "20L 0, 90S 24, 135L 24, 190G 11, 225L 11, 265G 24, 290L 24, 345G -6, 430L -6, 530G 2, 660O -4, 800G 0",
  }),
};
