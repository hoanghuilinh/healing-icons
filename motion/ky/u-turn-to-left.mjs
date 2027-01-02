import { spec, net, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { nhe } from "./download-2.mjs";
import { khung } from "./file.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { giuNac } from "./open-external.mjs";
// ===== Dùng chung cho u-turn-to-left, -right, -up, undo, undo-2: nét là sợi dây, mỗi dáng một đường cong liền tính lại từ toạ độ nên nét luôn dày 2, không gãy; đầu mũi bám đầu dây và xoay theo hướng dây =====
const s = (n) => `${+n.toFixed(2) + 0}`.replace(/^(-?)0\./, "$1."), m = (n) => `${+n.toFixed(1) + 0}`.replace(/^(-?)0\./, "$1."), DO = 180 / Math.PI;
const huong = (C, x) => { const [a, b] = [C(x - 0.01), C(x + 0.01)]; return [(b[0] - a[0]) / 0.02, (b[1] - a[1]) / 0.02]; };
/** Đường cong trơn qua C(k) với k chạy qua mọi nút K, tiếp tuyến lấy đúng từ C, tay cầm đi theo điểm đã làm tròn nên hai bên nút thẳng hàng, tay cầm dài theo góc đổi hướng nên cung tròn vẫn tròn. Khúc sau nối đối xứng thì viết tắt bằng `s`. */
export const noiDay = (C, K) => {
  let [x, y] = C(K[0]).map((v) => +v.toFixed(1)), d = `M${m(x)} ${m(y)}`, cu = null;
  for (let i = 1; i < K.length; i++) {
    const [p, q, g, e] = [C(K[i - 1]), C(K[i]), huong(C, K[i - 1]), huong(C, K[i])], f = Math.abs(Math.atan2(g[0] * e[1] - g[1] * e[0], g[0] * e[0] + g[1] * e[1])), h = ((K[i] - K[i - 1]) / 3) * (f > 0.01 ? (4 * Math.tan(f / 4)) / f : 1);
    const a = [g[0] * h, g[1] * h], X = +q[0].toFixed(1), Y = +q[1].toFixed(1), noi = cu && Math.hypot(a[0] - cu[0], a[1] - cu[1]) < 0.22, b = [X - e[0] * h - x, Y - e[1] * h - y];
    if (f < 0.002 && Math.abs(g[0] * (q[1] - p[1]) - g[1] * (q[0] - p[0])) < 0.01) { const [u, v] = [m(X - x), m(Y - y)]; d += v === "0" ? `h${u}` : u === "0" ? `v${v}` : `l${u} ${v}`; cu = null; x = X; y = Y; continue; }
    d += (noi ? "s" : "c") + [...(noi ? [] : a.map(h * Math.hypot(...g) > 2.6 ? m : s)), ...b.map(h * Math.hypot(...e) > 2.6 ? m : s), m(X - x), m(Y - y)].join(" "); cu = [X - x - b[0], Y - y - b[1]].map((v) => +v.toFixed(2)); x = X; y = Y;
  }
  return d.replace(/ -/g, "-").replace(/ (-?\d*)(\.\d+) \./g, " $1$2.");
};
/** H: { nghi: đường lúc nghỉ, chop: [x, y], canh: [[x, y], [x, y]], day: (số của dáng) => { C: chỗ trên dây theo độ dài, dau, cuoi: hai đầu đang hiện, nut: các nút giữa }, ngan: nét dừng trước chóp bao nhiêu }.
 * moc: { tên số: dãy mốc } theo đúng thứ tự `H.so`; cup, lac: hai cánh cụp, đầu mũi gật thêm (độ); nac: nấc làm tròn từng số. */
export const soiDay = (dur, H, { cup, lac, ...moc }, nac) => {
  const F = H.so.map((k) => (moc[k] ? doc("tx", moc[k], dur) : () => 0)), P = dangNe(dur, "n", giuNac(dur, (t) => F.map((f) => f(t)), nac), nac.map(() => 0.001)), [CUP, LAC] = [cup, lac].map((m) => (m ? doc("tx", m, dur) : () => 0));
  const dau = (v) => { const { C, cuoi } = H.day(v), [x, y] = C(cuoi), [a, b] = huong(C, cuoi); return [x, y, Math.atan2(b, a) * DO]; }, N = dau(H.so.map(() => 0)), [X0, Y0] = [H.chop[0] - N[0], H.chop[1] - N[1]], o = H.chop.join(" ");
  const cho = (t) => { const [x, y, g] = dau(F.map((f) => f(t))); const r = ((g - N[2] + 540) % 360) - 180, c = Math.cos(r / DO), n = Math.sin(r / DO); return { tx: x + X0 * c - Y0 * n - H.chop[0], ty: y + X0 * n + Y0 * c - H.chop[1], r: r + LAC(t) }; };
  const canh = ([p, q]) => { const g = N[2] / DO, h = Math.sign((q - H.chop[1]) * Math.cos(g) - (p - H.chop[0]) * Math.sin(g)); return khung(dur, o, undefined, (t) => { const c = cho(t); return { ...c, r: c.r + h * CUP(t) }; }); };
  const duong = (v) => { if (v.every((x) => !x)) return H.nghi; const { C, dau: a, cuoi, nut } = H.day(v), b = cuoi - (H.ngan ?? 0.5); return noiDay(C, [a, ...nut.filter((k) => k > a + 0.35 && k < b - 0.35), b]); };
  const day = (c) => lopDang(P, duong, "net", c), ten = H.canh.map((e, i) => net(i ? "canhB" : "canhA", `M${H.chop.join(" ")}L${e.join(" ")}`)).join(""), hai = day(2) + ten;
  return { spec: spec(dur, { ...P.bp, ...nhe({ canhA: canh(H.canh[0]), canhB: canh(H.canh[1]) }) }, { tron: true }), ve: { outline: hai, "outline-duo": day(1) + ten, fill: hai, "fill-duo": mo(0.4, day(2)) + ten } };
};
// ===== Chữ U: đuôi thẳng dài 5, nửa vòng tròn bán kính 5, thân thẳng dài 13. Toạ độ riêng: p là phía lưng khúc cua, q là phía đuôi, gốc ở tâm khúc cua =====
export const CUA = 5 + 5 * Math.PI, DAI = CUA + 13, NUT = [5, 5 + 2.5 * Math.PI, CUA];
export const chuU = (x) => { if (x < 5) return [x - 5, 5]; if (x > CUA) return [CUA - x, -5]; const g = (x - 5) / 5; return [5 * Math.sin(g), 5 * Math.cos(g)]; };
/** Đoạn mềm 0 tới 1, hai đầu êm. */
export const em = (x) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); };
// mui: đầu mũi chạy tới; duoi: đuôi chạy tới dọc theo đường; be: lưng khúc cua văng ra; dui: nửa trước thân dúi xuống; vay: đuôi vẩy vào trong lòng chữ U.
export const XE = {
  so: ["mui", "duoi", "be", "dui", "vay"], nghi: "M11 18.3333h5c2.7613 0 5-2.2387 5-5h0c0-2.7613-2.2387-5-5-5H3.3333", chop: [3, 8.3333], canh: [[7.6667, 13], [7.6667, 3.6667]],
  day: ([mui, duoi, be, dui, vay]) => ({
    C: (x) => { const [p, q] = chuU(x), w = Math.max(0, (x - CUA) / 13), v = 1 - em((x - duoi) / 9); return [16 + p * (p > 0 ? 1 + be / 5 : 1), 13.3333 + q + dui * w * w - vay * v]; },
    dau: duoi, cuoi: DAI + mui, nut: NUT,
  }),
};
export default {
  y: "Ô tô quay đầu: xe lùi lại một chút thò đuôi dài ra, rồi rồ ga ôm trọn khúc cua, lưng cua văng ra ngoài vì ly tâm, đuôi xe chạy vòng theo đường cua lên tới nơi, xe phanh gấp, đầu dúi xuống còn hai cánh ghì lại, rồi ngóc lên và lăn lùi về chỗ",
  ...soiDay(900, XE, {
    mui: "130S -.85, 165L -.85, 330G 1.5, 390O 1.75, 470L 1.75, 690S -.25, 820S 0", duoi: "130S -1.5, 165L -1.5, 400G 8.2, 450L 8.2, 800S -.3, 880S 0",
    be: "165L 0, 300S 1.6, 440S -.6, 620S 0", dui: "270L 0, 410S 1.2, 470L 1.2, 620S -.4, 780S 0", cup: "165L 0, 300S 10, 435S -9, 480L -9, 660S 2, 800S 0",
  }, [0.2, 0.6, 0.4, 0.35, 0.3]),
};
