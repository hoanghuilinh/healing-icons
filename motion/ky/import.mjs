import { spec, khoet, den, mo, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { doc } from "../ky-td/_td.mjs";
import { tenKeo, veTen } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
import { nacHinh } from "./follow-obj-down.mjs";
// ===== Dùng chung: cuốn dáng (import, install; dành cho các vật mềm đổi dáng khác) =====
// f(t) trả mảng số của dáng ở ms t, buoc là nấc làm tròn từng số. Mỗi khung hình hiện đúng một dáng vẽ liền, đổi dáng bằng nacHinh nên không nháy ở 60, 120, 144 Hz.
// them: { o, up, tranh } (tranh: mốc của bộ phận mang nó). Trả { bp, hinh: [[bộ phận, số]...] }; hinh[0] là dáng nghỉ. Vẽ: veDang(P, (số, bộ phận, thêm) => net(bộ phận, đường(số), 1, thêm)).
export const dangDoi = (dur, ten, f, buoc, { o = "12 12", up, tranh = [] } = {}) => {
  const M = nacHinh(dur, (t) => { const v = f(t).map((x, i) => +(Math.round(x / buoc[i]) * buoc[i]).toFixed(3) + 0); return [v.join(" "), v]; }, tranh);
  return { bp: Object.fromEntries(M.map(([, , op], i) => [ten + i, { o, ...(up ? { up } : {}), ...(M.length > 1 ? { op } : {}) }])), hinh: M.map(([, v], i) => [ten + i, v]) };
};
/** Mọi dáng nằm chung một lớp mang sẵn thuộc tính vẽ, mỗi dáng chỉ còn đường d. kieu: "net", "mang" (tô) hoặc "dac" (tô kèm viền dày 2); mau: 1, 2 hoặc mã màu trong mặt nạ. */
export const lopDang = (P, duong, kieu, mau = 1) => {
  const m = mau === 2 ? "var(--hi-c2,currentColor)" : mau === 1 ? "currentColor" : mau, f = kieu === "net" ? "none" : m, v = kieu === "mang" ? "none" : m;
  return `<g data-lop="" style="fill:${f};stroke:${v}" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">${P.hinh.map(([p, x], i) => `<path ${mau === 2 ? 'data-color="color-2" ' : ""}data-part="${p}" d="${duong(x)}" ${i ? AN : ""}/>`).join("")}</g>`;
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
/** moc: mo, vong, no (vách phình bằng mấy phần đáy võng, một số: hai phần đổi cùng nhịp nên ít dáng), nhay (cả giếng nhấc, dương là xuống); ten: mốc mũi tên. */
export const thaGau = (dur, moc, ten) => {
  const fm = doc("tx", moc.mo, dur), fv = doc("tx", moc.vong, dur), P = dangDoi(dur, "h", (t) => { const v = Math.round(fv(t) / 0.2) * 0.2; return [fm(t), v * moc.no, v]; }, [0.42, 0.01, 0.2], { up: "hop", tranh: moc.nhay.split(",").map(parseFloat) });
  const to = (c) => lopDang(P, (v) => gieng(v, true), "dac", c), denN = (p, d, a) => netDen(p, d, 2, a);
  const vien = lopDang(P, gieng, "net");
  return {
    spec: spec(dur, { ...P.bp, hop: { o: "12 21.6667", ty: moc.nhay }, ...nhe(tenKeo(dur, T, ten)) }, { tron: true }),
    ve: {
      outline: vien + veTen(T, 2),
      "outline-duo": mo(0.3, lopDang(P, (v) => gieng(v, true, 0.3333), "mang", 2)) + vien + veTen(T, 1),
      fill: khoet(veTen(T, 1, denN), to(1), "f") + khoet(den("hop", "M-40 8.0333H64V64H-40Z"), veTen(T, 2), "g"),
      "fill-duo": mo(0.4, to(2)) + veTen(T, 1),
    },
  };
};
export default {
  y: "Đầu mũi tên như chiếc gầu: dây giữ ở trên cuộn nó lên tận miệng giếng, miệng hộp nới ra cho nó lọt, rồi dây thả tuột, gầu lao xuống dộng đáy, đáy võng và vách phình dội một tiếng lớn, gầu nẩy lên dộng thêm một tiếng nhỏ rồi treo yên",
  ...thaGau(940, {
    mo: "8L 0, 66S 1.26, 322L 1.26, 400S 0", no: 1,
    vong: "312L 0, 388O 1.2, 425L 1.2, 530S -.6, 612L -.2, 655O .8, 790S 0", nhay: "190S -.35, 322L -.35, 395O 0",
  }, {
    duoi: "190S -1.15, 222L -1.15, 322F 0", mui: "190S -10.6, 220L -10.6, 322F 1.6, 395O 2.85, 425L 2.85, 530S -1.5, 618F 1.5, 660O 2.35, 800S -.25, 895G 0", cup: "10L 0, 75S 25, 135L 25, 190G 0, 222L 0, 262G 25, 298L 25, 350G -6, 430L -6, 530G 2, 660O -4, 800G 0",
  }),
};
