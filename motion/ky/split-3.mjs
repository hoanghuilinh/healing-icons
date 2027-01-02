import { spec, net, mang, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { netNac } from "./redo-2.mjs";
import { gomNac } from "./reuse.mjs";
import { k60 } from "./repeat-2.mjs";
// ===== Dùng chung cho split-3, split-4, split-three-ways: cả hình (hoặc phần uốn được) vẽ liền theo nấc, mỗi khung hình hiện đúng một nấc nên thân, ngạnh không rời nhau ở mọi tần số. =====
//   const B = nacHinh(DUR, TEN, mốc, diem, { root, them, dau, sai, yen }); spec: B.spec, ve: veNac(B.nac, ve, NGHI)
// TEN: tên các số của dáng (lúc nghỉ đều 0); mốc: { tên: "khung 60 Hz + chữ + giá trị" }; diem(v): các điểm của hình, để đo hai dáng lệch nhau bao nhiêu; them: bộ phận chạy liên tục khác (mốc ms); tho: dưới 1 là gom nấc thưa hơn, nhẹ hơn.
export const nacHinh = (dur, ten, moc, diem, { root, them = {}, dau = "n", sai = 0.4, yen = 0.14, tho = 1 } = {}) => {
  for (const k in moc) if (!ten.includes(k)) throw Error(`không có mốc "${k}"`);
  const F = ten.map((k) => (moc[k] ? doc("tx", k60(moc[k]), dur) : () => 0)), at = (t) => F.map((f) => f(t));
  const Z = gomNac(dur, at, ten.map(() => 0), (p, q) => { const a = diem(p), b = diem(q); return Math.max(...a.map((x, i) => Math.hypot(x[0] - b[i][0], x[1] - b[i][1]))) * tho; }, dau, sai, yen);
  return { nac: Z.nac, at, spec: spec(dur, { ...(root ? { root } : {}), ...them, ...Z.parts }, { tron: true }) };
};
const gs = (n) => `${+n.toFixed(2)}`.replace(/^(-?)0\./, "$1.");
/** Viết đường bằng bước tương đối cho nhẹ. lenh: [["M", [x, y]], ["L", ...], ["Q", [x, y], [x, y]], ["C", ...]]. */
export const viet = (lenh) => { let q = [0, 0]; return lenh.map(([k, ...D]) => { const V = D.flatMap(([x, y]) => (k === "M" ? [x, y] : [x - q[0], y - q[1]]).map(gs)); q = D.at(-1).map((x) => +x.toFixed(2)); return (k === "M" ? k : k.toLowerCase()) + V.reduce((a, b) => a + (a && b[0] !== "-" ? " " : "") + b, ""); }).join(""); };
/** Bốn style. ve(dáng): [đường màu chính, đường màu phụ]; NGHI: { net, fill, duo }, mỗi cái [màu chính, màu phụ] lúc nghỉ; daoFill: ở Fill hai lớp đổi màu cho nhau. them: { outline, ... } vẽ thêm phía sau. */
export const veNac = (nac, ve, NGHI, { dau = "n", daoFill = false, them = {} } = {}) => {
  const D = nac.map(ve), I = D.map((_, i) => i), lop = (j, c) => (D[0][j] ? netNac(I, dau, (i) => D[i][j], c) : ""), y = (f, k, j, c) => (NGHI[k][j] ? f("ny", NGHI[k][j], c) : ""), [p, q] = daoFill ? [2, 1] : [1, 2];
  return {
    outline: y(net, "net", 1, 2) + lop(1, 2) + (them.outline ?? "") + y(net, "net", 0) + lop(0, 1),
    "outline-duo": y(net, "net", 1) + (them["outline-duo"] ?? "") + y(net, "net", 0) + netNac(I, dau, (i) => D[i].filter(Boolean).join("")),
    fill: y(mang, "fill", 1, q) + lop(1, q) + (them.fill ?? "") + y(mang, "fill", 0, p) + lop(0, p),
    "fill-duo": mo(0.4, y(mang, "duo", 1, 2), lop(1, 2), them.duoMo ?? "") + (them["fill-duo"] ?? "") + y(mang, "duo", 0) + lop(0, 1),
  };
};
// ===== Cây chạc hai (split-3, split-4): gốc đứng yên ở 12 21,67, chạc J lắc được, hai nhánh vươn hay rụt riêng. =====
export const CHAC = ["x", "y", "gt", "vt", "gp", "vp", "goc"], RAD = Math.PI / 180, DAI = 11.7851, CANH = 5.6667;
/** k: -1 nhánh trái, 1 nhánh phải. Trả đỉnh mũi, hướng ra, hai đầu cánh. */
const nhanh = (J, k, g, v) => { const f = (45 + g) * RAD, u = [k * Math.cos(f), -Math.sin(f)], T = [J[0] + u[0] * (DAI + v), J[1] + u[1] * (DAI + v)], c = (h) => { const a = Math.atan2(-u[1], -u[0]) + (h * Math.PI) / 4; return [T[0] + CANH * Math.cos(a), T[1] + CANH * Math.sin(a)]; }; return { T, u, A: c(1), B: c(-1) }; };
/** x, y: chạc dời; gt, gp: nhánh trái, phải ngửa lên bao nhiêu độ; vt, vp: vươn ra (âm là rụt); goc: gốc thân nhấc theo trục dọc. */
export const chac = ([x, y, gt, vt, gp, vp, goc]) => { const J = [12 + x, 12 + y], F = [12, 21.6667 + goc], K = [12 + x * 0.3, (12 + y) * 0.38 + F[1] * 0.62], l = Math.hypot(K[0] - J[0], K[1] - J[1]); return { J, F, K, b: [J[0] + ((K[0] - J[0]) / l) * 1.104, J[1] + ((K[1] - J[1]) / l) * 1.104], t: nhanh(J, -1, gt, vt), p: nhanh(J, 1, gp, vp) }; };
export const diemChac = (v) => { const H = chac(v); return [H.J, H.F, H.t.T, H.t.A, H.t.B, H.p.T, H.p.A, H.p.B]; };
/** Thân liền một nhánh, kèm ngạnh. */
export const thanNhanh = (H, n) => [["M", n.T], ["L", [H.J[0] + n.u[0] * 1.105, H.J[1] + n.u[1] * 1.105]], ["Q", H.J, H.b], ["Q", H.K, H.F], ["M", n.A], ["L", n.T], ["L", n.B]];
// ===== split-3 =====
const ve3 = (v) => { const H = chac(v), p = H.p; return [viet(thanNhanh(H, H.t)), viet([["M", [H.J[0] + p.u[0] * 3.3, H.J[1] + p.u[1] * 3.3]], ["L", p.T], ["M", p.A], ["L", p.T], ["L", p.B]])]; };
const NGHI = {
  net: ["M3.6667 9.3333V3.6667H9.3333M3.6667 3.6667l7.552 7.552c.5.5.7813 1.1787.7813 1.8853v8.5627", "M20.3333 9.3333V3.6667H14.6667M14.3333 9.6667 20.3333 3.6667"],
  fill: ["M6.0813 4.6667h3.252c.552 0 1-.448 1-1s-.448-1-1-1H3.6667c-.552 0-1 .448-1 1V9.3333c0 .552.448 1 1 1s1-.448 1-1v-3.252l5.8453 5.8453c.3147.3147.488.7333.488 1.1787v8.5613c0 .552.448 1 1 1s1-.448 1-1v-8.5613c0-.98-.3813-1.9-1.0747-2.5933L6.0813 4.6667Z", "M21.256 3.284c-.1013-.244-.296-.4387-.54-.5413-.1227-.0507-.252-.0773-.3827-.0773h-5.6667c-.552 0-1 .448-1 1s.448 1 1 1h3.252l-4.2933 4.2933c-.3907.3907-.3907 1.024 0 1.4147.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933l4.2933-4.2933v3.252c0 .552.448 1 1 1s1-.448 1-1V3.6667c0-.1307-.0267-.26-.0773-.3827Z"],
  duo: ["M6.0813 4.6667H9.3333C9.8853 4.6667 10.3333 4.2187 10.3333 3.6667 10.3333 3.1147 9.8853 2.6667 9.3333 2.6667H3.6667C3.1147 2.6667 2.6667 3.1147 2.6667 3.6667V9.3333C2.6667 9.8853 3.1147 10.3333 3.6667 10.3333 4.2187 10.3333 4.6667 9.8853 4.6667 9.3333V6.0814L10.512 11.9266C10.8267 12.2413 11 12.66 11 13.1053V21.6667C11 22.2187 11.448 22.6667 12 22.6667 12.552 22.6667 13 22.2187 13 21.6667V13.1053C13 12.1253 12.6187 11.2054 11.9253 10.512L6.0813 4.6667Z", "M21.256 3.284C21.1547 3.04 20.96 2.8453 20.716 2.7427 20.5933 2.692 20.464 2.6654 20.3333 2.6654H14.6667C14.1147 2.6654 13.6667 3.1134 13.6667 3.6654 13.6667 4.2174 14.1147 4.6654 14.6667 4.6654H17.9187L13.6253 8.9587C13.2347 9.3493 13.2347 9.9827 13.6253 10.3734 13.82 10.568 14.076 10.6667 14.332 10.6667 14.588 10.6667 14.844 10.5694 15.0387 10.3734L19.332 6.0801V9.332C19.332 9.884 19.78 10.332 20.332 10.332 20.884 10.332 21.332 9.884 21.332 9.332V3.6667C21.332 3.536 21.3067 3.4067 21.256 3.284Z"],
};
/** mốc viết bằng số khung 60 Hz. */
export const phanVan = (dur, moc, them) => { const B = nacHinh(dur, CHAC, moc, diemChac, them); return { nac: B.nac, spec: B.spec, ve: veNac(B.nac, ve3, NGHI) }; };
const B = phanVan(1000, {
  x: "8S -1.5, 11L -1.5, 20S 1.5, 23L 1.5, 29S 0", y: "8S .3, 11L .3, 15S .8, 20S .3, 23L .3, 29S 3.4, 32L 3.4, 38O 0",
  vt: "8S 1.7, 11L 1.7, 20S -2.6, 23L -2.6, 29S -1.5, 32L -1.5, 38O 3.5, 42L 3.5, 51S -.4, 58S 0", vp: "8S -2.6, 11L -2.6, 20S 1.7, 23L 1.7, 29S -1.5, 32L -1.5, 38O 3.5, 42L 3.5, 51S -.4, 58S 0",
  gt: "8S 5, 11L 5, 20S -7, 23L -7, 29S -8, 32L -8, 38O 0", gp: "8S -7, 11L -7, 20S 5, 23L 5, 29S -8, 32L -8, 38O 0",
}, { sai: 0.5, yen: 0.16, tho: 0.75 });
export default {
  y: "Ngã ba phân vân: gốc ngả sang trái vươn mũi trái ra còn mũi phải rụt lại, đổi ý ngả phắt sang phải vươn mũi phải, thụp xuống nghĩ một nhịp, rồi bung cả hai mũi cùng lúc ra hai góc và về chỗ",
  spec: B.spec, ve: B.ve,
};
