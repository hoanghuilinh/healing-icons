import { spec, mang, den } from "./_dung.mjs";
import { khung, netDen } from "./file.mjs";
import { veLai, CUNG, MUI } from "./file-refresh.mjs";
import { xeTai, nhunXe } from "./truck-check.mjs";
// Bản tô của hình gốc: mũi tên vẽ liền một mảng, ở Fill và Fill Duo như nhau.
const LAIT = "M10 1C10 .4477 9.5523 0 9 0C8.4477 0 8 .4477 8 1V1.5035C7.2446 .9763 6.3256 .6667 5.3333 .6667C2.7557 .6667 .6667 2.7557 .6667 5.3333C.6667 7.9109 2.7557 10 5.3333 10C6.6707 10 7.8784 9.4353 8.7274 8.5356C9.1064 8.1339 9.088 7.501 8.6863 7.122C8.2846 6.7429 7.6517 6.7613 7.2726 7.1631C6.7856 7.6793 6.0973 8 5.3333 8C3.8603 8 2.6667 6.8064 2.6667 5.3333C2.6667 3.8603 3.8603 2.6667 5.3333 2.6667C6.0086 2.6667 6.6263 2.9181 7.0971 3.3333H5.6667C5.1144 3.3333 4.6667 3.7811 4.6667 4.3333C4.6667 4.8856 5.1144 5.3333 5.6667 5.3333H9C9.5523 5.3333 10 4.8856 10 4.3333V1Z";
const DUR = 985, T = 500, X = 5.3333, Y = 5.3333;
const HO = den("lai", "M5.3333 1.6667a3.6666 3.6666 0 1 0 0 7.3333a3.6666 3.6666 0 1 0 0-7.3333") + netDen("lai", CUNG(X, Y), 5.6) + netDen("lai", MUI(X, Y), 5.6);
// Cùng nhịp quayLai của họ refresh, nhưng dấu ở góc trên trái nên nép vào trong khi mũi tên quét qua mép trái và mép trên.
const quay = (() => {
  const em = (u) => 1 - (1 - u) ** 3, muot = (u) => u * u * (3 - 2 * u), H = 0.16;
  const deu = (u) => (u < H ? (u * u) / (2 * H) : u > 1 - H ? 1 - H - ((1 - u) * (1 - u)) / (2 * H) : u - H / 2) / (1 - H);
  const chay = (moc) => (t) => { const i = moc.findIndex((m) => t <= m[0]); if (i < 0) return moc.at(-1)[1]; if (!i) return moc[0][1]; const [a, u] = moc[i - 1], [b, v, e = muot] = moc[i]; return u + (v - u) * e((t - a) / (b - a)); };
  const r = chay([[0, 0], [115, -14, em], [130, -14], [T, 372, deu], [T + 125, 357.5], [T + 235, 360]]);
  const s = chay([[0, 1], [115, 0.86, em], [T - 85, 0.86], [T + 25, 1.05], [T + 45, 1.05], [T + 150, 0.98], [T + 235, 1]]);
  const can = (t, truc) => { const g = (r(t) * Math.PI) / 180, c = Math.cos(g), k = Math.sin(g), xa = ([a, b]) => -(truc ? a * k + b * c : a * c - b * k); return Math.max(0.1, 0.12 - 4 + s(t) * (Math.max(2.75, xa([2.75, -3.25]), xa([2.75, -0.75]), xa([0.25, -0.75])) + 0.75)); };
  const cua = (f, w, gop) => (t) => gop(Array.from({ length: 17.3333 }, (_, i) => f(Math.min(DUR, Math.max(0, t + ((i - 8) / 8) * w)))));
  const nep = (truc) => { const m = cua(cua((t) => can(t, truc), 45, (v) => Math.max(...v)), 45, (v) => v.reduce((a, b) => a + b) / 13); return (t) => (t < 1 || t > DUR - 1.5 ? 0 : m(t)); };
  const nx = nep(0), ny = nep(1);
  return khung(DUR, `${X} ${Y}`, undefined, (t) => ({ r: r(t), s: s(t), tx: nx(t), ty: ny(t) }), [0.9, 2, DUR - 2, DUR - 1]);
})();
const xe = nhunXe(T + 10, { lun: 1.9333, chui: 1.4, nay: 0.5333, dai: 120, giu: 5, ve: 140, het: DUR });
// Lúc mũi tên quay, thùng xe hạ xuống một chút và rung theo như máy nổ, rồi mới nhún hẳn khi mũi tên khớp lại.
const RUNG = [[190, .7333, -.9], [240, .2667, .7], [290, 1, -.9], [340, .4, .7], [390, 1, -.8], [440, .5333, .5], [T + 10, .8, 0]];
const rung = (i) => RUNG.map((m) => `${m[0]}S ${m[i]}`).join(", ");
xe.than.ty = xe.than.ty.replace(`${T + 10}L 0`, `140L 0, ${rung(1)}`);
xe.than.r = xe.than.r.replace(`${T + 10}L 0`, `140L 0, ${rung(2)}`);
xe.than.k = `140L 0, 200S -3.6, ${T}L -3.6, ${T + 130}S 0`;
xe.than.sx = xe.than.sx.replace(`${T + 10}L .987`, `140L .987, 200S .972, ${T + 10}L .972`);
export default {
  y: "Mũi tên vòng thu lại lùi lấy đà rồi quay trọn một vòng, thùng xe rung theo như máy nổ, mũi tên khớp lại thì xe lún hẳn xuống giảm xóc rồi nẩy lên đứng yên, bánh bám đất",
  spec: spec(DUR, { lai: quay, ...xe }, { tron: true }),
  ve: xeTai({
    noc: 13, vai: 11.6539,
    nen: [1.5867, "M1.5862 10.8482C2.654 11.5751 3.944 12 5.3333 12C7.2442 12 8.9713 11.1914 10.1821 9.9081C11.008 9.0327 11.2048 7.7914 10.7889 6.7419C11.5239 6.1951 12 5.3198 12 4.3333V3.6667", 3.6667],
    to: "M0 9.292C1.216 10.9253 3.1453 12 5.3333 12C7.1613 12 8.9293 11.2373 10.1827 9.908C11.0067 9.0347 11.204 7.7907 10.788 6.7413C11.524 6.1947 12 5.3187 12 4.3333V2.6667",
    toD: "M0 9.3342C1.2163 10.953 3.1524 12 5.3333 12C7.2445 12 8.9715 11.1912 10.1821 9.9081C11.008 9.0327 11.2049 7.7914 10.7889 6.7419C11.5239 6.1951 12 5.3198 12 4.3333V2.6676",
    ho: HO,
  }, (c, s) => (/fill/.test(s) ? mang("lai", LAIT, c) : veLai(X, Y, c))),
};
