import { spec, net, mang, khoet, AN } from "./_dung.mjs";
import { khung, netDen } from "./file.mjs";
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
// Rãnh trong đĩa Fill Duo: cung bán kính 8,3, cách mép đĩa 1,4, vẽ từ góc 190 độ tới chỗ thân bút đi qua (405 độ).
const R_RANH = 8.3, G0 = 190, G1 = 405, RANH = cungHo(G0, G1, R_RANH) + DU, DAI_RANH = G1 - G0 + (daiDu([12 + R_RANH * Math.cos(G1 / DO), 12 - R_RANH * Math.sin(G1 / DO)]) / R_RANH) * DO;
/** Khoanh tròn: vòng ngoài rút đầu nét từ miệng ngược về góc g0 trong lúc ngòi ra chỗ bắt đầu, rồi ngòi lượn ngược chiều kim đồng hồ quanh (cx, cy) bán kính r và đầu nét chạy đúng theo tay tới miệng, lố lo độ rồi rút về.
 * T0: lúc bắt đầu khoanh; T1: lúc đầu nét tới miệng; T2: lúc bút về chỗ; day, dayDia: vòng và đĩa Fill Duo bị đẩy theo tay mấy đơn vị.
 * bat: { xa, len, giu, dap, lun }: khoanh xong bút bật dọc thân ra khỏi miệng xa đơn vị mỗi trục (xong lúc len, giữ tới giu), cắm về lúc dap làm vòng lún lun đơn vị. Không có bat thì bút lướt thẳng về chỗ. */
export const khoanh = (dur, { cx, cy, r, g0 = 190, T0, T1, T2, day = 0.5, dayDia = 0.85, lo = 6, qua = 0.12, bat }) => {
  const goc = (t) => { const u = Math.min(1, Math.max(0, (t - T0) / (T1 - T0))); return g0 + (B - g0) * (0.5 * u + 0.5 * muot(u)); };
  const tren = (g) => [cx + r * Math.cos(g / DO), cy - r * Math.sin(g / DO)], noi = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k], doc = (v) => [NGOI[0] + v, NGOI[1] - v];
  const ngoi = (t) => {
    if (t >= T0 && t < T1) return tren(goc(t));
    if (t < T0) return noi(NGOI, tren(g0), muot(t / T0));
    if (bat) {
      const { xa, len, giu, dap, sau = 0.7 } = bat;
      if (t < giu) return noi(tren(B), doc(xa), 1 - (1 - Math.min(1, (t - T1) / (len - T1))) ** 2.4);
      if (t < dap) return doc(xa * (1 - ((t - giu) / (dap - giu)) ** 1.9));
      return doc(t < dap + 60 ? -sau * Math.sin((Math.PI / 2) * ((t - dap) / 60)) : -sau * (1 - muot((t - dap - 60) / (T2 - dap - 60))));
    }
    const u = Math.min(1, (t - T1) / (T2 - T1));
    return noi(NGOI, tren(B), 1 - (u < 0.55 ? (1 + qua) * muot(u / 0.55) : 1 + qua * (1 - muot((u - 0.55) / 0.45))));
  };
  const dau = (t) => (t < T0 ? B + (g0 - B) * muot(t / T0) : t < T1 ? goc(t) + lo * muot((t - T0) / (T1 - T0)) : B + lo * (1 - muot((t - T1 - 40) / 180)));
  const nhich = (t, d) => {
    if (!bat || t < T1) { const [x, y] = ngoi(t); return { tx: ((x - NGOI[0]) * d) / r, ty: ((y - NGOI[1]) * d) / r }; }
    const [x, y] = tren(B), k = (d / r) * (1 - muot((t - T1) / (bat.len - T1 + 40))), v = t - bat.dap, l = v < 0 ? 0 : bat.lun * (v < 70 ? Math.sin((Math.PI / 2) * (v / 70)) : 1 - muot((v - 70) / (dur - 30 - bat.dap - 70)));
    return { tx: (x - NGOI[0]) * k - l, ty: (y - NGOI[1]) * k + l };
  };
  // Rãnh Fill Duo: đầu chạy theo tay rồi chui xuống dưới thân bút, đuôi đuổi theo và lấp lại, tắt hẳn dưới thân bút.
  const T3 = T1 + 60, T4 = T3 + 170, ranhDau = (t) => (t < T1 ? goc(t) : B + (G1 - B) * muot((t - T1) / (T3 - T1))), ranhDuoi = (t) => g0 + (G1 - g0) * muot((t - T1 + 90) / (T4 - T1 + 90));
  const f = (g) => khung(dur, "12 12", undefined, g), dong = `0L 0, 1L 1, ${dur - 3}L 1, ${dur - 2}L 0`;
  return {
    but: butTua(dur, ngoi), dia: f((t) => nhich(t, dayDia)), yen: { ...f((t) => nhich(t, day)), op: `0L 1, 1L 0, ${dur - 3}L 0, ${dur - 2}L 1` },
    vong: { ...f((t) => ({ ...nhich(t, day), d: (1 - (dau(t) - A) / DAI) / 1.01 })), op: dong },
    ranh: { ...f((t) => ({ ...nhich(t, dayDia), r: g0 - ranhDuoi(t), d: (1 - Math.max(0, ranhDau(t) - ranhDuoi(t)) / DAI_RANH) / 1.01 })), op: `0L 0, ${T0}L 0, ${T0 + 1}L 1, ${T4}L 1, ${T4 + 1}L 0` },
  };
};
const DUONG = cungHo(A, B + QUA) + DU, veVong = (yen = net("yen", VONG)) => yen + net("vong", DUONG, 1, AN);
const VONGF = "M21.02 8.372C20.4893 8.524 20.1813 9.0773 20.3333 9.608C20.5546 10.3827 20.6666 11.188 20.6666 12C20.6666 16.7787 16.7786 20.6667 11.9999 20.6667S3.3332 16.7787 3.3332 12S7.2213 3.3333 12 3.3333C12.812 3.3333 13.6173 3.4453 14.392 3.6666C14.9187 3.8173 15.476 3.5106 15.628 2.9799C15.78 2.4492 15.4733 1.8959 14.9413 1.7426C13.988 1.4693 12.9986 1.3319 12 1.3319C6.1187 1.3333 1.3333 6.1187 1.3333 12S6.1186 22.6667 12 22.6667S22.6667 17.8814 22.6667 12C22.6667 11.0013 22.528 10.012 22.2547 9.0587C22.104 8.528 21.5454 8.2227 21.0187 8.372Z";
const BUTF = "M22.0404 1.9596C22.4309 2.3501 22.4309 2.9833 22.0404 3.3738L11.0404 14.3737C10.6499 14.7643 10.0167 14.7643 9.6262 14.3737C9.2357 13.9832 9.2357 13.3501 9.6262 12.9596L20.6263 1.9596C21.0168 1.569 21.6499 1.569 22.0404 1.9596Z", DIA = "M12 1.3333C6.1091 1.3333 1.3333 6.1089 1.3333 12S6.1091 22.6667 12 22.6667S22.6667 17.8911 22.6667 12S17.8909 1.3333 12 1.3333Z";
const DUR = 880;
export default {
  y: "Ngòi bút lượn sang trái làm nét vòng rút lại nửa đường, rồi khoanh một nhát vòng xuống dưới sang phải, nét vòng chạy đúng theo tay tới sát miệng, lố một chút, bút nhấc về chỗ",
  spec: spec(DUR, khoanh(DUR, { cx: 9.55, cy: 14.45, r: 3, T0: 190, T1: 530, T2: 770 }), { tron: true }),
  ve: {
    outline: veVong() + net("but", BUT, 2),
    "outline-duo": veVong() + net("but", BUT),
    fill: veVong(mang("yen", VONGF)) + net("but", BUT, 2),
    // Đĩa Fill Duo không có nét vòng: ngòi khoét một rãnh tròn đầu trong lòng đĩa, đuôi rãnh đuổi theo lấp lại.
    "fill-duo": khoet(netDen("ranh", RANH, 1.9, AN), mang("dia", DIA, 2, 'opacity=".4"')) + mang("but", BUTF),
  },
};
