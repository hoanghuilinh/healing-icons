import { spec, net, mang, mo, khoet, den, track, AN } from "./_dung.mjs";
import { yenDong } from "./chats.mjs";
// ===== Dùng chung: bốn góc khung là bốn miếng rời (focus, expand*, full-screen*) =====
// Mỗi góc đi riêng: dời chỗ nguyên nét, chân dài ngắn bằng toạ độ (kênh d), không co giãn nên nét luôn dày 2.
//   HÌNH   KHUNG = { nua: nửa cạnh khung (tâm khung ra tim nét), bo: bán kính góc, chan: đoạn thẳng mỗi chân, tam: [x, y] }.
//   GÓC    thứ tự 0 trên trái, 1 trên phải, 2 dưới phải, 3 dưới trái. Khung chỉ có vài góc (expand-2...) thì bỏ trống phần tử: [moc, , moc].
//   MỐC    của một góc: ra (đơn vị mỗi trục, dương là văng xa tâm theo đường chéo), x, y (dời thêm theo trục của khung hình), r (xoay quanh đúng góc đó, độ), chan (hai chân dài thêm, âm là ngắn lại; [ngang, doc] nếu khác nhau).
//   DÙNG   spec(DUR, { ...gocRoi(DUR, [moc0, moc1, moc2, moc3], H) }, { tron: true }), ve: veGocRoi(c, H, { gocs: [0, 2], co: true })
//          co: true khi có mốc chan (đổi sang hình hai nửa góc lúc động). Fill Duo: mo(0.4, veGocRoi(2, H)).
//   Chỗ trống trong khung 24: khung nua 8.3333 chỉ ra thêm được 1,2; muốn đi xa thì thu vào trước.
export const KHUNG = { nua: 8.3333, bo: 2.6667, chan: 2.6667, tam: [12, 12] };
const DAU = [[-1, -1], [1, -1], [1, 1], [-1, 1]], so = (n) => +n.toFixed(4), TOI = 5;
/** Dãy mốc qua một phép đổi giá trị. */
export const doi = (moc, f) => moc.split(",").map((m) => { const [a, v] = m.trim().split(" "); return `${a} ${so(f(+v))}`; }).join(", ");
// Độ dài nửa cung bo bán kính 1 (cung bậc ba của bộ icon).
const NUA_CUNG = 0.7853;
export const gocRoi = (dur, mocs, H = KHUNG) => {
  const op = yenDong(dur), ra = {};
  mocs.forEach((m, i) => {
    if (!m) return;
    const [a, b] = DAU[i], o = `${so(H.tam[0] + a * H.nua)} ${so(H.tam[1] + b * H.nua)}`;
    const di = { o, ...(m.ra ? { tx: doi(m.ra, (v) => v * a), ty: doi(m.ra, (v) => v * b) } : {}), ...(m.x ? { tx2: m.x } : {}), ...(m.y ? { ty2: m.y } : {}), ...(m.r ? { r: m.r } : {}) };
    if (!m.chan) { ra["g" + i] = di; return; }
    const L = NUA_CUNG * H.bo + H.chan + TOI, d = (c) => doi(track("d", c, dur)[0][0] === 0 && !/^\s*0/.test(c) ? "0L 0, " + c : c, (v) => (TOI - v) / L / 1.01), [n, e] = Array.isArray(m.chan) ? m.chan : [m.chan, m.chan];
    ra["g" + i] = { ...di, op: op.yen }; ra["g" + i + "n"] = { ...di, d: d(n), op: op.dong }; ra["g" + i + "d"] = { ...di, d: d(e), op: op.dong };
  });
  return ra;
};
/** Nét của các góc, màu c; gocs: góc nào có mặt; co: có mốc chan. */
export const veGocRoi = (c = 1, H = KHUNG, { gocs = [0, 1, 2, 3], co = false } = {}) => gocs.map((i) => {
  const [a, b] = DAU[i], P = (u, v) => `${so(H.tam[0] + a * (H.nua - u))} ${so(H.tam[1] + b * (H.nua - v))}`, R = H.bo, k = R * 0.4475, e = R + H.chan;
  // Nửa cung (chẻ đôi cung bậc ba ở giữa) rồi tới chân, chân vẽ dài dư TOI đơn vị.
  const m = (3 * k + R) / 8, c1 = [(2 * k + R) / 4, k / 4], p = [0, (k + R) / 2];
  const nua = (T) => `M${T(m, m)}C${T(c1[0], c1[1])} ${T(p[1], 0)} ${T(R, 0)}L${T(e + TOI, 0)}`;
  return net("g" + i, `M${P(0, e)}L${P(0, R)}C${P(0, k)} ${P(k, 0)} ${P(R, 0)}L${P(e, 0)}`, c) + (co ? net(`g${i}n`, nua(P), c, AN) + net(`g${i}d`, nua((u, v) => P(v, u)), c, AN) : "");
}).join("");
const tron = (r) => `M${12 - r} 12a${r} ${r} 0 1 1 ${2 * r} 0a${r} ${r} 0 1 1-${2 * r} 0z`;
/** Chấm giữa khung (bán kính ngoài 4) đổi dáng bằng toạ độ: bản nét là đĩa trừ lỗ, lỗ tự co theo nên vành luôn dày 2. moc: các kênh của chấm, sx, sy tính trên bán kính ngoài. */
export const chamDeo = (dur, moc) => ({ cham: { o: "12 12", ...moc }, lo: { o: "12 12", ...Object.fromEntries(Object.entries(moc).map(([k, v]) => [k, /^s/.test(k) ? doi(v, (x) => 2 * x - 1) : v])) } });
/** Bốn style của chấm: [outline, outline-duo, tô]. */
export const veCham = { vanh: (c) => khoet(den("lo", tron(2)), mang("cham", tron(4), c), "c"), nen: mang("cham", tron(3), 2, 'opacity=".3"'), to: (c, them = "") => mang("cham", tron(4), c, them) };
// ===== focus =====
/** Hai cặp góc đối nhau thay phiên véo; a: quãng ra của cặp trên trái và dưới phải, b: của cặp kia; r: mốc thêm từng góc. */
export const veoNet = (dur, a, b, cham, r = [{}, {}, {}, {}]) => spec(dur, { ...gocRoi(dur, [a, b, a, b].map((ra, i) => ({ ra, ...r[i] }))), ...chamDeo(dur, { r: `0L 45, ${dur}L 45`, ...cham }) });
const DUR = 900;
export default {
  y: "Ống kính dò nét: bốn góc khung nới ra, hai góc chéo véo vào làm chấm nheo lại như đồng tử mèo, tới hai góc chéo kia véo ngược chiều, rồi cả bốn góc cùng chộp lại, chấm co tròn bắt được nét rồi giãn ra",
  spec: veoNet(DUR, "120O .9, 145L .9, 265F -2.5, 300L -2.5, 420S .9, 445L .9, 545F -1.45, 600L -1.45, 760G .3, 870G 0", "120O .9, 285L .9, 410F -2.5, 445L -2.5, 545S -1.45, 600L -1.45, 760G .3, 870G 0", {
    sx: "228L 1, 290O .7, 310L .7, 415S 1.12, 525L 1.1, 590O .74, 620L .74, 740G 1.14, 860G 1", sy: "228L 1, 290O 1.12, 310L 1.12, 372L 1.08, 436O .7, 455L .7, 530S .95, 590O .74, 620L .74, 740G 1.14, 860G 1",
  }),
  ve: {
    outline: veCham.vanh(2) + veGocRoi(1),
    "outline-duo": veCham.nen + veCham.vanh(1) + veGocRoi(1),
    fill: veCham.to(2) + veGocRoi(1),
    "fill-duo": mo(0.4, veGocRoi(2)) + veCham.to(1),
  },
};
