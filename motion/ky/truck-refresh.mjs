import { spec, mang, den } from "./_dung.mjs";
import { khung, netDen } from "./file.mjs";
import { veLai, CUNG, MUI } from "./file-refresh.mjs";
import { xeTai, nhunXe } from "./truck-check.mjs";
// Bản tô của hình gốc: mũi tên vẽ liền một mảng, ở Fill và Fill Duo như nhau.
const LAIT = "M7.5 .75C7.5 .33579 7.16421 0 6.75 0C6.33579 0 6 .33579 6 .75V1.12764C5.43342 .73225 4.74423 .5 4 .5C2.06679 .5 .5 2.06679 .5 4C.5 5.93321 2.06679 7.5 4 7.5C5.00305 7.5 5.90882 7.07651 6.54552 6.40169C6.82977 6.10041 6.81598 5.62573 6.5147 5.34147C6.21342 5.05721 5.73874 5.07101 5.45448 5.37229C5.08918 5.75947 4.57295 6 4 6C2.89521 6 2 5.10479 2 4C2 2.89521 2.89521 2 4 2C4.50647 2 4.96973 2.18854 5.32281 2.5H4.25C3.83579 2.5 3.5 2.83579 3.5 3.25C3.5 3.66421 3.83579 4 4.25 4H6.75C7.16421 4 7.5 3.66421 7.5 3.25V.75Z";
const DUR = 985, T = 500, X = 4, Y = 4;
const HO = den("lai", "M4 1.25a2.75 2.75 0 1 0 0 5.5a2.75 2.75 0 1 0 0-5.5") + netDen("lai", CUNG(X, Y), 4.2) + netDen("lai", MUI(X, Y), 4.2);
// Cùng nhịp quayLai của họ refresh, nhưng dấu ở góc trên trái nên nép vào trong khi mũi tên quét qua mép trái và mép trên.
const quay = (() => {
  const em = (u) => 1 - (1 - u) ** 3, muot = (u) => u * u * (3 - 2 * u), H = 0.16;
  const deu = (u) => (u < H ? (u * u) / (2 * H) : u > 1 - H ? 1 - H - ((1 - u) * (1 - u)) / (2 * H) : u - H / 2) / (1 - H);
  const chay = (moc) => (t) => { const i = moc.findIndex((m) => t <= m[0]); if (i < 0) return moc.at(-1)[1]; if (!i) return moc[0][1]; const [a, u] = moc[i - 1], [b, v, e = muot] = moc[i]; return u + (v - u) * e((t - a) / (b - a)); };
  const r = chay([[0, 0], [115, -14, em], [130, -14], [T, 372, deu], [T + 125, 357.5], [T + 235, 360]]);
  const s = chay([[0, 1], [115, 0.86, em], [T - 85, 0.86], [T + 25, 1.05], [T + 45, 1.05], [T + 150, 0.98], [T + 235, 1]]);
  const can = (t, truc) => { const g = (r(t) * Math.PI) / 180, c = Math.cos(g), k = Math.sin(g), xa = ([a, b]) => -(truc ? a * k + b * c : a * c - b * k); return Math.max(0.1, 0.12 - 4 + s(t) * (Math.max(2.75, xa([2.75, -3.25]), xa([2.75, -0.75]), xa([0.25, -0.75])) + 0.75)); };
  const cua = (f, w, gop) => (t) => gop(Array.from({ length: 13 }, (_, i) => f(Math.min(DUR, Math.max(0, t + ((i - 6) / 6) * w)))));
  const nep = (truc) => { const m = cua(cua((t) => can(t, truc), 45, (v) => Math.max(...v)), 45, (v) => v.reduce((a, b) => a + b) / 13); return (t) => (t < 1 || t > DUR - 1.5 ? 0 : m(t)); };
  const nx = nep(0), ny = nep(1);
  return khung(DUR, `${X} ${Y}`, undefined, (t) => ({ r: r(t), s: s(t), tx: nx(t), ty: ny(t) }), [0.9, 2, DUR - 2, DUR - 1]);
})();
const xe = nhunXe(T + 10, { lun: 1.45, chui: 1.4, nay: 0.4, dai: 120, giu: 5, ve: 140, het: DUR });
// Lúc mũi tên quay, thùng xe hạ xuống một chút và rung theo như máy nổ, rồi mới nhún hẳn khi mũi tên khớp lại.
const RUNG = [[190, .55, -.9], [240, .2, .7], [290, .75, -.9], [340, .3, .7], [390, .75, -.8], [440, .4, .5], [T + 10, .6, 0]];
const rung = (i) => RUNG.map((m) => `${m[0]}S ${m[i]}`).join(", ");
xe.than.ty = xe.than.ty.replace(`${T + 10}L 0`, `140L 0, ${rung(1)}`);
xe.than.r = xe.than.r.replace(`${T + 10}L 0`, `140L 0, ${rung(2)}`);
xe.than.k = `140L 0, 200S -3.6, ${T}L -3.6, ${T + 130}S 0`;
xe.than.sx = xe.than.sx.replace(`${T + 10}L .987`, `140L .987, 200S .972, ${T + 10}L .972`);
export default {
  y: "Mũi tên vòng thu lại lùi lấy đà rồi quay trọn một vòng, thùng xe rung theo như máy nổ, mũi tên khớp lại thì xe lún hẳn xuống giảm xóc rồi nẩy lên đứng yên, bánh bám đất",
  spec: spec(DUR, { lai: quay, ...xe }, { tron: true }),
  ve: xeTai({
    noc: 9.75, vai: 8.7404,
    nen: [1.19, "M1.18966 8.13617C1.99053 8.68135 2.95802 9 4 9C5.43315 9 6.72844 8.39358 7.63655 7.43109C8.25599 6.77456 8.40363 5.84357 8.09165 5.05641C8.6429 4.64632 9 3.98986 9 3.25V2.75", 2.75],
    to: "M0 6.969C.912 8.194 2.359 9 4 9C5.371 9 6.697 8.428 7.637 7.431C8.255 6.776 8.403 5.843 8.091 5.056C8.643 4.646 9 3.989 9 3.25V2",
    toD: "M0 7.00067C.91222 8.21477 2.36431 9 4 9C5.43341 9 6.72862 8.39337 7.63655 7.43108C8.25599 6.77455 8.40364 5.84356 8.09166 5.0564C8.6429 4.64631 9 3.98986 9 3.25V2.00067",
    ho: HO,
  }, (c, s) => (/fill/.test(s) ? mang("lai", LAIT, c) : veLai(X, Y, c))),
};
