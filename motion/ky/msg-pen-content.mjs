import { spec, track, net, mang, khoet, den, AN } from "./_dung.mjs";
import { khung, netDen, tai } from "./file.mjs";
import { chia } from "./link-2-slash.mjs";
import { DU, cach, daiDu, mauDuong, yenDong } from "./chats.mjs";
import { theoXien } from "./envelope-arrow-right.mjs";
import { KHOI } from "./msg-quote.mjs";
const VIEN = "M17.3713 3.9619c-1.5363-1.0287-3.3837-1.6285-5.3713-1.6285C6.6613 2.3333 2.3333 6.6613 2.3333 12c0 1.7587.4773 3.4027 1.2973 4.8227.5733 1.0747-.0707 3.616-1.2973 4.844 1.6667.0907 3.8627-.6627 4.844-1.2973.652.376 1.6853.8747 3.0387 1.1307.5773.1093 1.1747.1667 1.784.1667 5.3387 0 9.6667-4.328 9.6667-9.6667 0-.4189-.0267-.8315-.0783-1.2364";
const TREN = "M2.3333 21.6667C3.56 20.4388 4.204 17.8971 3.6307 16.8225C2.8107 15.4027 2.3333 13.7584 2.3333 12C2.3333 6.6613 6.6613 2.3333 12 2.3333C17.3387 2.3333 21.6667 6.6613 21.6667 12C21.6667 17.3387 17.3387 21.6667 12 21.6667";
const DUOI = "M2.3333 21.6667C4 21.7572 6.196 21.0039 7.1773 20.3692C7.8293 20.7455 8.8627 21.2441 10.216 21.5C10.7933 21.6093 11.3907 21.6667 12 21.6667C17.3387 21.6667 21.6667 17.3387 21.6667 12C21.6667 6.6613 17.3387 2.3333 12 2.3333";
const BUT = "m17.3945 9.2723 4.5483-4.5483c.5207-.5207.5207-1.3649 0-1.8856l-.7811-.7811c-.5207-.5207-1.3649-.5207-1.8856 0l-4.5483 4.5483-1.0611 3.7279 3.7279-1.0611Z";
const BUTF = "m22.4772 1.9707-.4479-.4479c-.9088-.9101-2.3907-.9101-3.2995 0l-4.2148 4.2148c-.1068.1075-.1888.2376-.2383.3808l-1.2279 3.5612c-.1251.362-.0325.7631.2383 1.0332.1901.1908.4467.2929.7071.2929.1093 0 .2188-.0176.3255-.0547l3.5612-1.2279c.1445-.0495.2748-.1308.3815-.2383l4.2148-4.2148c.4415-.4408.6836-1.0267.6836-1.6497 0-.6237-.2435-1.2096-.6836-1.6497Z";
const DIA = "m12 1.3333C6.1185 1.3333 1.3333 6.1185 1.3333 12c0 1.8587.4948 3.6992 1.4153 5.2943.3164.5937-.1276 2.6687-1.1224 3.6653-.2787.2793-.3685.6967-.2265 1.0644.1407.3685.4857.6197.8789.6413.1055.0059.2136.0084.3229.0084 1.526 0 3.3789-.5429 4.5872-1.1615.9011.4577 1.8541.7839 2.8412.97.6445.1224 1.3073.1843 1.97.1843 5.8815 0 10.6667-4.7852 10.6667-10.6667S17.8815 1.3333 12 1.3333Z";
const H = [[13.6667, 10.3333], [17.3945, 9.2723], [21.9428, 4.724], [22.3333, 3.7812], [21.9428, 2.8384], [21.1617, 2.0573], [20.2189, 1.6667], [19.2761, 2.0573], [14.7278, 6.6056], [13.6667, 10.3333]];

const O = "13.6667 10.3333", Y = 14.3333, DAI = 10;
// Chỗ bắt đầu và độ dài dòng dưới của hình gốc: Fill và Fill Duo lệch một chút so với bản nét.
const DONG = { cd: [7.6667, 6], cdf: [7, 5.3333], cdd: [7.6667, 5.3333] };
const chu = (n, c, f = net) => { const [x, l] = DONG[n]; return f("dt", `M${x} 9.6667h2`, c) + f("cy", `M${x} ${Y}h${l}`, c) + f(n, `M${x} ${Y}h${DAI}v1.5v-3`, c, AN); };
/** Viền hở né bút như `netNe`, nhưng lúc nghỉ đầu nét trên chạm hẳn vào thân bút: hai đầu nét rời ra tới khe đơn vị trong mep khung đầu rồi cuối lượt nối lại. */
const neBut = (dur, d, dau, M, vat, { khe, xa, v, mep = 8 }) => {
  const P = mauDuong(d), D = [0], n = Math.round(dur * 0.06); for (let i = 1; i < P.length; i++) D.push(D[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const L = D.at(-1) + daiDu(P.at(-1)), i0 = P.reduce((m, p, i) => (Math.hypot(p[0] - dau[0], p[1] - dau[1]) < Math.hypot(P[m][0] - dau[0], P[m][1] - dau[1]) ? i : m), 0);
  const ho = (i, t) => cach(M(t)(P[i]), vat(t)) - 2, h0 = ho(i0, 0) - 1e-3, dich = h0 < 0 ? khe : Math.min(h0, khe);
  const S = Array.from({ length: n + 1 }, (_, k) => { const t = (dur * k) / n; if (!k || k === n) return D[i0]; const can = h0 + (dich - h0) * Math.min(1, k / mep, (n - k) / mep), het = D[i0] + xa; for (let i = 1; i < P.length; i++) { if (D[i] > het) return het; if (ho(i, t) < can) return D[i - 1]; } return het; });
  const E = S.map((_, i) => Math.min(...S.map((s, j) => s + v * Math.abs(i - j))));
  return (t) => { const x = (t / dur) * n, i = Math.min(n - 1, Math.floor(x)); return (1 - (E[i] + (E[i + 1] - E[i]) * (x - i)) / L) / 1.01; };
};
/** Bút xuống dòng viết tiếp. but: chuyển động quanh ngòi so với bong bóng; than: bong bóng lăn quanh tâm; T: [bắt đầu xoá, xoá xong, ngòi chạm, ngòi nhấc, bắt đầu trả, trả xong]; con: dòng dưới còn lại mấy đơn vị; lui: đầu nét mực cách ngòi. */
export const xuongDong = (dur, { but, than, T: [a, b, c, d, e, f], lui = 0.7, khe = [1.1, 1.7], hep = [4, 4], v = 2.4 }) => {
  const op = yenDong(dur), B = { o: O, up: "than", ...but }, P = theoXien(dur, B), M = theoXien(dur, { o: "12 12", ...than }), bx = track("tx", but.tx, dur), ngoi = (t) => 13.6667 + tai(bx, t) - lui;
  const em = (k) => { const u = Math.min(1, Math.max(0, k)); return u * u * (3 - 2 * u); };
  const dai = (t, [x, l]) => { const con = ngoi(c) - x, het = ngoi(d) - x; return t < c ? l + (con - l) * em((t - a) / (b - a)) : t < d ? ngoi(t) - x : het + (l - het) * em((t - e) / (f - e)); };
  const dong = Object.fromEntries(Object.entries(DONG).map(([n, k]) => [n, { ...khung(dur, `${k[0]} ${Y}`, "than", (t) => ({ d: (1 - dai(t, k) / (DAI + 4.5)) / 1.01 })), op: op.dong }]));
  const vat = (t) => H.map(P(t)).map(M(t)), canh = (d, dau, i) => { const f = neBut(dur, d, dau, M, vat, { khe: khe[i], xa: hep[i], v }); return { ...khung(dur, "12 12", "than", (t) => ({ d: f(t) })), op: op.dong }; };
  return { but: B, cy: { o: "12 12", up: "than", op: op.yen }, ...dong, dt: { o: "12 12", up: "than" }, than: { o: "12 12", ...than }, yen: { o: "12 12", up: "than", op: op.yen }, tren: canh(TREN, [17.3713, 3.9619], 0), duoi: canh(DUOI, [21.5884, 10.7636], 1) };
};
const vien = net("yen", VIEN) + net("tren", chia(TREN) + DU, 1, AN) + net("duoi", chia(DUOI) + DU, 1, AN);
const HO = den("but", BUTF, 'stroke="#000" stroke-width="4" stroke-linejoin="round"');
const DUR = 940;
export default {
  y: "Bút nhấc lên trong lúc dòng dưới xoá lùi, cắm xuống cuối dòng còn lại rồi viết một mạch dài quá chỗ cũ, đuôi bút dựng dần, bong bóng lăn theo tay viết, bút bay về thì dòng thu lại vừa khít",
  spec: spec(DUR, xuongDong(DUR, {
    T: [10, 160, 245, 530, 560, 720],
    but: { tx: "110S .2, 245G -1.6, 270L -1.6, 530S 2.6, 555L 2.6, 760G -.2, 890G 0", ty: "110S -.35, 245G 3.95, 535L 3.95, 760G -.1, 890G 0", r: "110S 3, 245G 8, 270L 8, 530S -25, 555L -25, 760G 2, 890G 0" },
    than: { r: "245L 0, 320O -4, 520S 6, 570L 6, 760G -1.5, 890G 0", tx: "320L 0, 520S .2, 570L .2, 760G 0" },
  }), { tron: true }),
  ve: {
    outline: vien + chu("cd", 2) + net("but", BUT, 2),
    "outline-duo": mang("but", BUT, 2, 'opacity=".3"') + vien + chu("cd", 1) + net("but", BUT),
    fill: khoet(HO + chu("cdf", 1, (p, d, _, t = "") => netDen(p, d, 2, t)), mang("than", KHOI)) + mang("but", BUTF, 2),
    "fill-duo": mang("than", DIA, 2, 'opacity=".4"') + chu("cdd", 1) + mang("but", BUTF),
  },
};
