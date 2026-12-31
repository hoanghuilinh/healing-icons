import { spec, net, mang, khoet, AN } from "./_dung.mjs";
import { khung } from "./file.mjs";
import { DU, daiDu } from "./chats.mjs";
const DO = 180 / Math.PI, n4 = (v) => +v.toFixed(4);
/** Cung tròn quanh tâm khung bán kính R, từ góc a tới góc b (độ, ngược chiều kim đồng hồ tính từ hướng phải), chia khúc 8 độ cho nét đứt vẽ đúng. */
export const cungHo = (a, b, R = 9.6667) => {
  const n = Math.ceil(Math.abs(b - a) / 8), w = (b - a) / n / DO, h = (4 / 3) * Math.tan(w / 4), P = (g) => [12 + R * Math.cos(g), 12 - R * Math.sin(g)], T = (g) => [-R * Math.sin(g), -R * Math.cos(g)];
  let o = `M${P(a / DO).map(n4).join(" ")}`;
  for (let i = 0; i < n; i++) { const g = a / DO + w * i, k = g + w, [p, q, s, t] = [P(g), P(k), T(g), T(k)]; o += `C${[p[0] + h * s[0], p[1] + h * s[1], q[0] - h * t[0], q[1] - h * t[1], ...q].map(n4).join(" ")}`; }
  return o;
};
/** Bút là một nét chéo. ty(t) trả về chỗ của ngòi; thân bút luôn đi qua miệng vòng (tua), nên ngòi vẽ rộng mà miệng vòng gần như đứng yên. */
const NGOI = [10.3333, 13.6667], TUA = [18.8354, 5.1646], BUT = "M21.3333 2.6667L10.3333 13.6667";
export const VONG = "M21.2947 9.3333C21.5373 10.18 21.6667 11.0747 21.6667 12C21.6667 17.3387 17.3387 21.6667 12 21.6667S2.3333 17.3387 2.3333 12S6.6613 2.3333 12 2.3333C12.9253 2.3333 13.82 2.4627 14.6667 2.7053";
export const butTua = (dur, ngoi) => khung(dur, NGOI.join(" "), undefined, (t) => { const [x, y] = ngoi(t); return { tx: x - NGOI[0], ty: y - NGOI[1], r: Math.atan2(TUA[1] - y, TUA[0] - x) * DO + 45 }; });
const muot = (x) => { const k = Math.min(1, Math.max(0, x)); return k * k * (3 - 2 * k); };
const A = 73.987, B = 376.013, QUA = 8, DO_DAI = 9.6667 / DO, DAI = B + QUA - A + daiDu([12 + 9.6667 * Math.cos((B + QUA) / DO), 12 - 9.6667 * Math.sin((B + QUA) / DO)]) / DO_DAI;
/** Khoanh tròn: vòng ngoài rút đầu nét từ miệng ngược về góc g0 trong lúc ngòi ra chỗ bắt đầu, rồi ngòi lượn ngược chiều kim đồng hồ quanh (cx, cy) bán kính r và đầu nét chạy đúng theo tay tới miệng, lố lo độ rồi rút về.
 * T0: lúc bắt đầu khoanh; T1: lúc đầu nét tới miệng; T2: lúc bút về chỗ; day: vòng bị đẩy theo tay mấy đơn vị. */
export const khoanh = (dur, { cx, cy, r, g0 = 190, T0, T1, T2, day = 0.5, lo = 6, qua = 0.12 }) => {
  const goc = (t) => { const u = Math.min(1, Math.max(0, (t - T0) / (T1 - T0))); return g0 + (B - g0) * (0.5 * u + 0.5 * muot(u)); };
  const tren = (g) => [cx + r * Math.cos(g / DO), cy - r * Math.sin(g / DO)];
  const ngoi = (t) => {
    if (t >= T0 && t < T1) return tren(goc(t));
    const [x, y] = tren(t < T0 ? g0 : B), u = Math.min(1, (t - T1) / (T2 - T1)), k = t < T0 ? muot(t / T0) : 1 - (u < 0.55 ? (1 + qua) * muot(u / 0.55) : 1 + qua * (1 - muot((u - 0.55) / 0.45)));
    return [NGOI[0] + (x - NGOI[0]) * k, NGOI[1] + (y - NGOI[1]) * k];
  };
  const dau = (t) => (t < T0 ? B + (g0 - B) * muot(t / T0) : t < T1 ? goc(t) + lo * muot((t - T0) / (T1 - T0)) : B + lo * (1 - muot((t - T1 - 40) / 180)));
  // Vành đĩa Fill Duo khuyết suốt từ đầu nét qua miệng, tới lúc bút khoanh xong thì khép kín luôn cả miệng.
  const vanhToi = (t) => (t < T0 ? A + 362 + (g0 - A - 362) * muot(t / T0) : Math.min(A + 362, goc(t) + (A + 392 - B) * muot((t - T1 + 110) / 180)));
  const nhich = (t) => { const [x, y] = ngoi(t), k = day / r; return { tx: (x - NGOI[0]) * k, ty: (y - NGOI[1]) * k }; };
  const f = (d) => khung(dur, "12 12", undefined, (t) => ({ ...nhich(t), ...(d ? { d: d(t) } : {}) })), dong = `0L 0, 1L 1, ${dur - 3}L 1, ${dur - 2}L 0`;
  return { but: butTua(dur, ngoi), dia: f(), yen: { ...f(), op: `0L 1, 1L 0, ${dur - 3}L 0, ${dur - 2}L 1` }, vong: { ...f((t) => (1 - (dau(t) - A) / DAI) / 1.01), op: dong }, che: { ...f(), op: `0L 0, 3L 0, 4L 1, ${dur - 6}L 1, ${dur - 5}L 0` }, moi: { ...f((t) => (1 - (vanhToi(t) - A) / 362) / 1.01), op: dong } };
};
const DUONG = cungHo(A, B + QUA) + DU, veVong = (yen = net("yen", VONG)) => yen + net("vong", DUONG, 1, AN);
const VONGF = "M21.02 8.372C20.4893 8.524 20.1813 9.0773 20.3333 9.608C20.5546 10.3827 20.6666 11.188 20.6666 12C20.6666 16.7787 16.7786 20.6667 11.9999 20.6667S3.3332 16.7787 3.3332 12S7.2213 3.3333 12 3.3333C12.812 3.3333 13.6173 3.4453 14.392 3.6666C14.9187 3.8173 15.476 3.5106 15.628 2.9799C15.78 2.4492 15.4733 1.8959 14.9413 1.7426C13.988 1.4693 12.9986 1.3319 12 1.3319C6.1187 1.3333 1.3333 6.1187 1.3333 12S6.1186 22.6667 12 22.6667S22.6667 17.8814 22.6667 12C22.6667 11.0013 22.528 10.012 22.2547 9.0587C22.104 8.528 21.5454 8.2227 21.0187 8.372Z";
// Vành đĩa Fill Duo: bằng đúng bề dày nét vòng, hai đầu cắt thẳng.
const vanh = (p, m, w, a, b) => `<path data-part="${p}" fill="none" stroke="${m}" stroke-width="${w}" d="${cungHo(a, b, 9.9)}" ${AN}/>`;
const BUTF = "M22.0404 1.9596C22.4309 2.3501 22.4309 2.9833 22.0404 3.3738L11.0404 14.3737C10.6499 14.7643 10.0167 14.7643 9.6262 14.3737C9.2357 13.9832 9.2357 13.3501 9.6262 12.9596L20.6263 1.9596C21.0168 1.569 21.6499 1.569 22.0404 1.9596Z", DIA = "M12 1.3333C6.1091 1.3333 1.3333 6.1089 1.3333 12S6.1091 22.6667 12 22.6667S22.6667 17.8911 22.6667 12S17.8909 1.3333 12 1.3333Z";
const DUR = 880;
export default {
  y: "Ngòi bút lượn sang trái làm nét vòng rút lại nửa đường, rồi khoanh một nhát vòng xuống dưới sang phải, nét vòng chạy đúng theo tay tới sát miệng, lố một chút, bút nhấc về chỗ",
  spec: spec(DUR, khoanh(DUR, { cx: 9.55, cy: 14.45, r: 3, T0: 190, T1: 530, T2: 770 }), { tron: true }),
  ve: {
    outline: veVong() + net("but", BUT, 2),
    "outline-duo": veVong() + net("but", BUT),
    fill: veVong(mang("yen", VONGF)) + net("but", BUT, 2),
    // Đĩa Fill Duo không có nét vòng: vành đĩa khuyết đi đúng quãng nét bị rút (kể cả miệng) rồi lành lại theo tay.
    "fill-duo": khoet(vanh("che", "#000", 2.4, A + 90, A + 360) + vanh("moi", "#fff", 3, A, A + 362), mang("dia", DIA, 2, 'opacity=".4"')) + mang("but", BUTF),
  },
};
