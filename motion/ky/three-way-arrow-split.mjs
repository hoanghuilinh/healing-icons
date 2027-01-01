import { spec, net, mo, AN } from "./_dung.mjs";
import { khung } from "./file.mjs";
import { yenDong } from "./chats.mjs";
import { doc } from "../ky-td/_td.mjs";
import { tenKeo, veTen } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
// Cánh hoa là chuỗi khúc nối khớp, khúc sau đứng đúng đầu khúc trước, mỗi khớp cong vài độ nên cả cánh uốn liền, nét luôn dày 2. Gốc cánh nằm trong thân nên không hở.
const T = { chop: [12, 2.3333], canh: [[8.3333, 6], [15.6667, 6]], duoi: [12, 21.6667] }, s = (n) => +n.toFixed(4);
const GOC = [12, 19.7707], CO = [11.2187, 17.8853], MUI = [3.6667, 10.3333], KHUC = 4, diem = (i) => [CO[0] + ((MUI[0] - CO[0]) * i) / KHUC, CO[1] + ((MUI[1] - CO[1]) * i) / KHUC];
const soi = (h, [x, y], n = 4) => `${+(h < 0 ? x : 24 - x).toFixed(n)} ${+y.toFixed(n)}`;
/** Lược mốc của khúc: sai số 0,07 đơn vị, 0,6 độ, hai khúc vẫn chồng kín nhau. */
const thua = (bp) => Object.fromEntries(Object.entries(bp).map(([n, b]) => [n, Object.fromEntries(Object.entries(b).map(([k, v]) => {
  if (!["tx", "ty", "r"].includes(k) || b.up) return [k, v];
  const P = v.split(", ").map((m) => m.split("L ").map(Number)), e = k === "r" ? 0.6 : 0.07, giu = (a, c) => { let w = e, j = -1; for (let i = a + 1; i < c; i++) { const d = Math.abs(P[i][1] - P[a][1] - ((P[c][1] - P[a][1]) * (P[i][0] - P[a][0])) / (P[c][0] - P[a][0])); if (d > w) { w = d; j = i; } } return j < 0 ? [c] : [...giu(a, j), ...giu(j, c)]; };
  return [k, [0, ...giu(0, P.length - 1)].map((i) => `${Math.round(P[i][0])}L ${+P[i][1].toFixed(2)}`).join(", ")];
}))]));
/** trai, phai: { no: mốc độ mở ở khớp thứ i (0 là gốc, KHUC là đầu mũi), cup: hai cánh mũi cụp vào }; ten: mốc mũi giữa. */
export const no = (dur, { trai, phai }, ten) => {
  const op = yenDong(dur), B = {}, KHOP = [GOC, ...Array.from({ length: KHUC }, (_, i) => diem(i + 1))], RAD = Math.PI / 180;
  for (const [k, h, m] of [["t", -1, trai], ["p", 1, phai]]) {
    const G = KHOP.map((_, i) => doc("r", m.no(i), dur)), X = KHOP.map(([x, y]) => [h < 0 ? x : 24 - x, y]);
    // Chỗ đứng của khớp i: lần lượt xoay từng khúc từ gốc ra.
    const dat = (t, i) => { let [x, y] = X[0], r = 0; for (let j = 0; j < i; j++) { r += h * G[j](t); const a = X[j + 1][0] - X[j][0], b = X[j + 1][1] - X[j][1], c = Math.cos(r * RAD), n = Math.sin(r * RAD); x += a * c - b * n; y += a * n + b * c; } return { tx: x - X[i][0], ty: y - X[i][1], r: r + h * G[i](t) }; };
    const bp = (i) => khung(dur, `${s(X[i][0])} ${s(X[i][1])}`, undefined, (t) => dat(t, i), [1, 2, dur - 3, dur - 2]);
    for (let i = 0; i < KHUC; i++) B[`${k}n${i}`] = { ...bp(i), op: op.dong };
    B[`${k}y`] = { o: soi(h, MUI), op: op.yen }; B[`${k}m`] = bp(KHUC);
    for (const [c, z] of [["a", 1], ["b", -1]]) B[k + c] = { o: soi(h, MUI), up: `${k}m`, r: m.cup.split(",").map((x) => { const [a, v] = x.trim().split(" "); return `${a} ${s(z * h * v)}`; }).join(", ") };
  }
  return spec(dur, { ...thua(B), ...nhe(tenKeo(dur, T, ten)) }, { tron: true });
};
/** Mốc uốn của cánh: gốc đi trước, mỗi khớp trễ thêm `tre` ms, mỗi khớp một phần góc. moc: [[ms, chữ cong, góc gốc]]; ti: tỉ lệ góc từng khớp. */
export const uon = (moc, tre, ti) => (i) => moc.map(([t, c, v], j) => `${t + (j < moc.length - 1 ? tre * i : 0)}${c} ${s(v * ti[i])}`).join(", ");
const doan = (h, i) => (i ? `M${soi(h, diem(i), 2)}` : `M${soi(h, GOC)}C${soi(h, [12, 19.064])} ${soi(h, [11.7187, 18.3853])} ${soi(h, CO)}`) + `L${soi(h, diem(i + 1), 2)}`;
// Các khúc chung một lớp mang sẵn thuộc tính vẽ, mỗi khúc chỉ còn đường d.
const canh = (c) => `<g data-lop="" ${c === 2 ? 'style="stroke:var(--hi-c2,currentColor)"' : 'stroke="currentColor"'} fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">${[["t", -1], ["p", 1]].map(([k, h]) => `<path ${c === 2 ? 'data-color="color-2" ' : ""}data-part="${k}y" d="M${soi(h, GOC)}C${soi(h, [12, 19.064])} ${soi(h, [11.7187, 18.3853])} ${soi(h, CO)}L${soi(h, MUI)}"/>` + Array.from({ length: KHUC }, (_, i) => `<path ${c === 2 ? 'data-color="color-2" ' : ""}data-part="${k}n${i}" d="${doan(h, i)}" ${AN}/>`).join("")).join("")}</g>`;
const dauMui = [["t", -1], ["p", 1]].map(([k, h]) => net(`${k}a`, `M${soi(h, MUI)}L${soi(h, [3.6667, 15])}`) + net(`${k}b`, `M${soi(h, MUI)}L${soi(h, [8.3333, 10.3333])}`)).join("");
const ve = (c, dau) => veTen(T, c, (p, d, them) => (p.startsWith("canh") === dau ? net(p, d, c, them) : "")), hai = canh(2) + ve(2, false) + ve(1, true) + dauMui;
export default {
  y: "Bông hoa nở: hai cánh bên khép nhẹ vào nhuỵ, cả bông thụp xuống, rồi cánh trái bung ra cong vít sang bên, cánh phải bung theo trễ một nhịp, đầu cánh vẩy sau cùng, nhuỵ giữa vươn thẳng lên, rồi hai cánh nhún nhẹ trở về",
  spec: no(900, {
    trai: { no: uon([[125, "S", -2.6], [145, "L", -2.6], [345, "G", 9], [430, "S", 7.6], [560, "S", 8], [770, "S", -0.7], [885, "S", 0]], 10, [1, 0.7, 0.9, 1, 1]), cup: "125S 4, 260S 4, 420S -8, 560S -5, 760S 0" },
    phai: { no: uon([[140, "S", -2.6], [215, "L", -2.6], [415, "G", 9], [495, "S", 7.6], [590, "S", 8], [780, "S", -0.7], [885, "S", 0]], 10, [1, 0.7, 0.9, 1, 1]), cup: "140S 4, 330S 4, 490S -8, 600S -5, 770S 0" },
  }, { mui: "130S -.4, 290L -.4, 480G 1.1, 590L 1.1, 790S -.2, 880S 0", cup: "130S 5, 330L 5, 500S -6, 600L -6, 780S 0" }),
  ve: { outline: hai, "outline-duo": canh(1) + ve(1, false) + ve(1, true) + dauMui, fill: hai, "fill-duo": mo(0.4, canh(2), ve(2, false)) + ve(1, true) + dauMui },
};
