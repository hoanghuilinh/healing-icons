import { spec, track, net, mang, den } from "./_dung.mjs";
import { khung, tai, netDen } from "./file.mjs";
import { bieuDo, veChart } from "./square-chart-heart.mjs";
import { theo } from "./pin-pen.mjs";
export const O = { x: 0, tren: 11.7004, phai: 10.9811 };
const TAM = [18.6667, 4], KINH = "M18.6667 7C20.324 7 21.6667 5.6573 21.6667 4C21.6667 2.3427 20.324 1 18.6667 1C17.0093 1 15.6667 2.3427 15.6667 4C15.6667 5.6573 17.0093 7 18.6667 7Z", CAN = "M20.7867 6.12L23 8.3333";
const VANH = "M18.6667 0C16.4571 0 14.6667 1.7904 14.6667 4C14.6667 6.2096 16.4571 8 18.6667 8C19.4087 8 20.1033 7.7981 20.6988 7.4463L22.2929 9.0404C22.6835 9.431 23.3165 9.431 23.7071 9.0404C24.0976 8.6499 24.0976 8.0167 23.7071 7.6262L22.1129 6.0321C22.4648 5.4366 22.6667 4.7419 22.6667 4C22.6667 1.7904 20.8763 0 18.6667 0ZM16.6667 4C16.6667 2.8949 17.5616 2 18.6667 2C19.7717 2 20.6667 2.8949 20.6667 4C20.6667 5.1051 19.7717 6 18.6667 6C17.5616 6 16.6667 5.1051 16.6667 4Z", DIA = (r) => `M18.6667 ${4 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}`;
const cach = ([x, y], [e, f], [a, b]) => { const u = a - e, w = b - f, k = u || w ? Math.min(1, Math.max(0, ((x - e) * u + (y - f) * w) / (u * u + w * w))) : 0; return Math.hypot(x - e - k * u, y - f - k * w); };
/** Kính chúi vào lòng ô rồi ra lại góc cũ. T0, T1: lúc đi, lúc về; toi: chỗ sâu nhất so với lúc nghỉ; vong: đường về lệch đường đi mấy đơn vị; giu: giữ lùi ở mép; da: dãy mốc văng ra ngoài lấy đà. */
export const duongKinh = (dur, { T0, T1, toi: [X, Y], vong, giu = 0, da = "0L 0", buong = 0 }) => {
  const D = track("tx", da, dur), L = Math.hypot(X, Y);
  return (t) => { const u = Math.min(1, Math.max(0, (t - T0) / (T1 - T0))), g = 2 * Math.PI * (0.45 * u + 0.55 * u * u * (3 - 2 * u)), a = (1 - Math.cos(g)) / 2, w = vong * a * Math.sin(g), l = Math.min(giu, 0.08 * t, 0.16 * (dur - 1 - t)), h = Math.max(0, l), v = tai(D, t); return { tx: X * a + (Y / L) * w - h + v, ty: Y * a - (X / L) * w + h - v, r: buong * a }; };
};
const nua = (v) => v.replace(/L (-?[\d.]+)/g, (_, x) => `L ${(x / 2).toFixed(4)}`), no = (v) => v.replace(/L (-?[\d.]+)/g, (_, x) => `L ${(1 + Math.max(0, -x) / 40).toFixed(4)}`);
/** Bộ phận của square-chart-search, bản trong khung và bản tự do dùng chung: hai đầu nét khung rút lại vừa đủ để chừa khoảng hở quanh kính. bd: tham số của bieuDo; r, s: dãy mốc nghiêng, phồng; ho: dãy mốc co giãn khoảng hở. */
export const soi = (dur, bd, { di, r, s, ho }, moc = []) => {
  const T = track("r", r, dur), S = track("s", s, dur), H = track("s", ho, dur), n = Math.round(dur * 0.06);
  const kinh = khung(dur, TAM.join(" "), undefined, (t) => { const { r: q, ...d } = di(t); return { ...d, r: q + tai(T, t), s: tai(S, t) }; }, moc); delete kinh.up;
  const M = theo(dur, kinh), K = theo(dur, bieuDo(dur, { ...O, ...bd }).khung);
  const hut = (t, dau, max) => { const m = M(t), k = K(t), c = m(TAM), a = m([20.7867, 6.12]), b = m([23, 8.3333]); for (let v = 0; v < max; v += 0.04) { const Q = k(dau(v)); if (Math.min(cach(Q, c, c) - 6 * m.s * tai(H, t), cach(Q, a, b) - 3 * m.s) >= 0.65) return v; } return max; };
  const rut = (dau, max) => { const V = Array.from({ length: n + 1 }, (_, i) => (i && i < n ? hut((dur * i) / n, dau, max) : 0)), E = V.map((_, i) => Math.max(0, ...V.map((v, j) => v - 1.5 * Math.abs(i - j)))); return E.map((v, i) => `${((dur * i) / n).toFixed(2)}L ${(i && i < n ? v : 0).toFixed(3)}`).join(", "); };
  return { ...bieuDo(dur, { ...O, ...bd, rut: { tren: rut((v) => [O.tren - v, 4.3333], O.tren - 6), phai: rut((v) => [19, O.phai + v], 17.3 - O.phai) } }), kinh, giua: { o: TAM.join(" "), tx: nua(kinh.tx), ty: nua(kinh.ty), s: no(kinh.tx) }, quang: { o: TAM.join(" "), up: "kinh", s: ho } };
};
// Khoảng hở theo kính; "giua" đi nửa đường, nối êm khoảng hở với góc khuyết; mảnh bên phải cán đi cùng kính, để lúc kính ở sâu không sót mẩu vụn giữa góc khuyết và cán.
// Bản đặc thêm mảnh "quang" thẳng đứng từ tim kính lên: mép trái khoảng hở đi thẳng lên cạnh ô, không gãy khấc ở chỗ hai vòng gặp nhau.
const HO = den("giua", DIA(5.7)) + den("quang", DIA(5.9)) + netDen("kinh", CAN, 5.9) + den("kinh", "M19 3H40V8.9H19Z");
const DUR = 940;
export default {
  y: "Kính lúp chúi vào lòng ô biểu đồ để soi, ô trĩu xuống theo kính, cột giữa đang cao thì thụp hẳn xuống né, kính lùi ra thì cột giữa bật vọt lên lại",
  spec: spec(DUR, soi(DUR, {
    cham: 130, cao: [1, 1, 1], tre: [0, 0, 0],
    nhip: [[[60, "L", 0], [220, "S", -0.6], [320, "L", -0.6], [500, "G", 0]], [[20, "L", 0], [170, "S", -6.7], [320, "L", -6.7], [490, "O", 1.05], [620, "G", -0.4], [710, "G", 0]], [[40, "L", 0], [180, "S", -0.45], [320, "L", -0.45], [490, "G", 0]]],
    nghieng: 2.4, keo: [0, 0.7], nhipK: [[60, "L", 0], [220, "S", 1], [290, "L", 1], [470, "G", -0.3], [610, "G", 0]],
  }, { di: duongKinh(DUR, { T0: 120, T1: 600, toi: [-4.8, 3.95], vong: 0.9, giu: 0.16 }), r: "120O 9, 300G 0, 450L 0, 610G 6, 730G -1, 840G 0", s: "120O .87, 280G .97, 450L .97, 610G .95, 760G 1", ho: "120L 1, 250G .85, 480L .85, 610G 1" }, [2, DUR - 2, DUR - 1]), { tron: true }),
  ve: veChart({ ...O, khuyet: DIA(6), khuyetT: DIA(6), ho: HO, hoT: HO + den("quang", "M12.78 4V-9H33V4Z") }, (c, s) => (/fill/.test(s) ? mang("kinh", VANH, c, 'fill-rule="evenodd"') : net("kinh", KINH + CAN, c))),
};
