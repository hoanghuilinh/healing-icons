import { spec, net, mang, khoet, den, track, AN } from "./_dung.mjs";
import { gap, khung, tai, netGoc, nenDuo, trangTo, trangDuo, netDen } from "./file.mjs";
import { chia, dodai } from "./link-2-slash.mjs";
// ===== Dùng chung cho file-pointer, file-send, file-replace, file-tree: nét né vật =====
/** Vị trí thật lúc t của các điểm thuộc bộ phận p (dời, xoay, xiên, co giãn quanh gốc p.o): viTri(dur, p)(t)([x, y]). */
export const viTri = (dur, p) => {
  const [ox, oy] = p.o.split(" ").map(Number), K = Object.fromEntries(["tx", "ty", "r", "k", "s", "sx", "sy"].filter((k) => p[k]).map((k) => [k, track(k, p[k], dur)])), v = (k, t, n) => (K[k] ? tai(K[k], t) : n);
  return (t) => {
    const g = (v("r", t, 0) * Math.PI) / 180, c = Math.cos(g), s = Math.sin(g), e = v("s", t, 1), a = v("sx", t, 1) * e, b = v("sy", t, 1) * e, k = Math.tan((v("k", t, 0) * Math.PI) / 180), X = ox + v("tx", t, 0), Y = oy + v("ty", t, 0);
    return ([x, y]) => { const q = (y - oy) * b, u = (x - ox) * a + q * k; return [X + u * c - q * s, Y + u * s + q * c]; };
  };
};
/** Điểm dọc một đường (M, L, H, V, C viết hoa) cách nhau khoảng 0,1 đơn vị, kèm quãng đường tới từng điểm. */
export const rac = (d) => {
  const P = [], B = (k, a, b, c, e) => (1 - k) ** 3 * a + 3 * (1 - k) ** 2 * k * b + 3 * (1 - k) * k * k * c + k ** 3 * e; let x = 0, y = 0;
  for (const [, c, n] of d.matchAll(/([MLHVC])([^MLHVC]*)/g)) {
    const v = n.match(/-?[\d.]+/g).map(Number), q = c === "H" ? [v[0], y] : c === "V" ? [x, v[0]] : v, buoc = c === "C" ? 6 : 2;
    for (let i = 0; i < q.length; i += buoc) {
      const [e, f, g, h, X, Y] = c === "C" ? q.slice(i, i + 6) : [x + (q[i] - x) / 3, y + (q[i + 1] - y) / 3, x + ((q[i] - x) * 2) / 3, y + ((q[i + 1] - y) * 2) / 3, q[i], q[i + 1]], N = c === "M" ? 1 : Math.max(1, Math.ceil(Math.hypot(X - x, Y - y) / 0.1));
      for (let j = 1; j <= N; j++) P.push(c === "M" ? [X, Y] : [B(j / N, x, e, g, X), B(j / N, y, f, h, Y)]);
      [x, y] = [X, Y];
    }
  }
  const D = [0]; for (let i = 1; i < P.length; i++) D.push(D[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  return { P, D };
};
/** Khoảng cách từ một điểm tới một đường gấp khúc. */
export const xa = ([x, y], d) => { let m = Infinity; for (let i = 1; i < d.length; i++) { const [e, f] = d[i - 1], u = d[i][0] - e, w = d[i][1] - f, k = Math.min(1, Math.max(0, ((x - e) * u + (y - f) * w) / (u * u + w * w || 1))); m = Math.min(m, Math.hypot(x - e - k * u, y - f - k * w)); } return m; };
/** Một nét dừng trước vật: nét chạy từ đầu đường tới chỗ đầu tiên cách vật dưới `cach` (đo tâm tới tâm) thì ngừng, nên khe luôn đúng bằng lúc nghỉ; vật rời đi thì nét mọc tiếp.
 * M(t): vị trí điểm của nét; vat(t): các đường gấp khúc của vật; v: nét dài ra nhiều nhất mấy đơn vị mỗi khung hình; nghi: độ dài lúc nghỉ. */
export const neVat = (dur, { o, up, M, duong, vat, cach, v = 1.7, nghi, it = 0 }) => {
  const { P, D } = rac(duong), L = dodai(chia(duong)), n = Math.round(dur * 0.06);
  const S = Array.from({ length: n + 1 }, (_, k) => {
    if (nghi !== undefined && (!k || k === n)) return nghi;
    const t = (dur * k) / n, m = M(t), W = vat(t), can = typeof cach === "function" ? cach(t) : cach; if (!W.length) return L;
    const h = (i) => Math.min(...W.map((d) => xa(m(P[i]), d)));
    let g = h(0); for (let i = 1; i < P.length; i++) { const u = h(i); if (u < can && u < g) return D[i - 1] + (D[i] - D[i - 1]) * Math.min(1, Math.max(0, (g - can) / (g - u))); g = u; }
    return L;
  });
  const E = S.map((_, i) => Math.max(it, Math.min(...S.map((s, j) => s + v * Math.abs(i - j)))));
  return khung(dur, o, up, (t) => { const x = (t / dur) * n, i = Math.min(n - 1, Math.floor(x)); return { d: (1 - (E[i] + (E[i + 1] - E[i]) * (x - i)) / L) / 1.01 }; });
};
/** Hình nghỉ (yen) nhường chỗ cho hình động (dong) trong 1 ms ở hai đầu lượt. */
export const YEN = (dur) => `0L 1, 1L 0, ${dur - 3}L 0, ${dur - 2}L 1`, DONG = (dur) => `0L 0, 1L 1, ${dur - 3}L 1, ${dur - 2}L 0`;
// Hai nét gặp nhau ngay dưới chân nếp gấp nên chỗ nối bị che.
export const VP = "M13.7813 2.3333C14.1347 2.3333 14.4733 2.4733 14.724 2.724L19.9427 7.9427C20.1933 8.1933 20.3333 8.532 20.3333 8.8853V19C20.3333 20.4733 19.14 21.6667 17.6667 21.6667";
export const VD = "M13.7813 2.3333H6.3333C4.86 2.3333 3.6667 3.528 3.6667 5V19C3.6667 20.472 4.86 21.6667 6.3333 21.6667H17.6667";
/** Viền trang khuyết góc dưới phải: vp chạy từ mép trên sang phải rồi xuống, vd chạy theo mép trái rồi đáy; hai đầu nét né vật. phai, duoi: chỗ hai đầu nét lúc nghỉ; vatP, vatD: vật mà mỗi nét né; khe: lúc động đầu nét được tới gần vật hơn lúc nghỉ (tâm tới tâm). */
export const vienNe = (dur, { than, phai, duoi, vatP, vatD = vatP, khe, v = 1.7 }) => {
  const M = viTri(dur, than), ganHon = (c) => (khe ? (t) => c + (Math.min(c, khe) - c) * Math.min(1, t / 100, (dur - t) / 100) : c), mot = (duong, dau, vat) => ({ ...neVat(dur, { o: than.o, up: "than", M, duong, vat, v, cach: ganHon(Math.min(...vat(0).map((d) => xa(dau, d))) - 1e-3), nghi: (() => { const { P, D } = rac(duong); return D[P.reduce((m, p, i) => (Math.hypot(p[0] - dau[0], p[1] - dau[1]) < Math.hypot(P[m][0] - dau[0], P[m][1] - dau[1]) ? i : m), 0)]; })() }), op: DONG(dur) });
  return { than, yen: { o: than.o, up: "than", op: YEN(dur) }, vp: mot(VP, phai, vatP), vd: mot(VD, duoi, vatD) };
};
export const veVien = (goc) => net("yen", goc) + net("vp", chia(VP), 1, AN) + net("vd", chia(VD), 1, AN);
/** Dòng chữ nằm trên trang, đầu phải rụt lại khi vật tới gần hơn `cach`; it: còn ngắn nhất chừng này để vẫn là một vạch, không thành chấm. */
export const chuNe = (dur, { than, y, den: x, vat, cach, it }) => neVat(dur, { it, o: than.o, up: "than", M: viTri(dur, than), duong: `M7.6667 ${y}H${x}`, vat, cach, nghi: x - 7.6667 });
// ===== Con trỏ =====
const TRO = "M14.8347 14.3573 22.7547 17.2507C23.088 17.372 23.0787 17.848 22.74 17.956L19.1147 19.116 17.9547 22.7413C17.8467 23.08 17.3707 23.0893 17.2493 22.756L14.356 14.836C14.2467 14.5387 14.536 14.2493 14.8347 14.3573Z";
const TROF = "M23.0987 16.3107L15.1787 13.4174C14.672 13.2321 14.1187 13.3547 13.736 13.7374C13.3547 14.1201 13.2334 14.6734 13.42 15.1787L16.3133 23.1C16.512 23.6413 17.028 24 17.6026 24H17.632C18.2173 23.9867 18.732 23.604 18.9093 23.0453L19.9133 19.9107L23.0493 18.908C23.608 18.7293 23.9907 18.2147 24.0027 17.628C24.0147 17.0413 23.648 16.512 23.0987 16.3107Z";
// Hai cạnh con trỏ kéo dài mãi ra góc dưới phải: phần trang phía sau con trỏ luôn để trống, không sót mẩu góc.
const NEM = [[25.86, 46.33], [14.356, 14.836], [14.42, 14.42], [14.8347, 14.3573], [46.33, 25.86]];
const HO = netDen("con", "M25.86 46.33L14.356 14.836C14.2467 14.5387 14.536 14.2493 14.8347 14.3573L46.33 25.86", 6) + den("con", "M25.86 46.33L14.356 14.836L14.8347 14.3573L46.33 25.86Z");
const IT = 1.3;
export const conTro = (dur, { con, than }) => {
  const C = viTri(dur, con), vat = (t) => [NEM.map(C(t))], chu = (x) => chuNe(dur, { than, y: 13, den: x, vat, cach: xa([x, 13], NEM) - 1e-3, it: IT });
  return { con, ...vienNe(dur, { than, phai: [20.3333, 12.1075], duoi: [12.5928, 21.6667], vatP: vat, khe: 3.15 }), chu1: chuNe(dur, { than, y: 9, den: 10.3333, vat, cach: 3.4, it: IT }), chu1t: chuNe(dur, { than, y: 9, den: 10.3333, vat, cach: 4.4, it: IT }), chu: chu(11.3333), chud: chu(10.6746) };
};
const VIEN = "M20.3333 12.1075V8.8855C20.3333 8.532 20.1933 8.1921 19.9427 7.9428L14.724 2.724C14.4733 2.4733 14.1347 2.3333 13.7813 2.3333H6.3333C4.86 2.3333 3.6667 3.528 3.6667 5V19C3.6667 20.472 4.86 21.6667 6.3333 21.6667H12.5928", L1 = "M7.6667 9H10.3333", L2 = (x) => `M7.6667 13H${x}`;
const DUR = 880;
// Con trỏ sát mép 24 nên không lùi ra được: lúc lấy đà nó thu nhỏ về phía góc (mũi lùi 1,2 mà đuôi đứng yên), rồi mới lao vào.
export default {
  y: "Con trỏ lùi mũi về góc lấy đà rồi lao vào bấm một nhát giữa trang, cả tờ giấy bị ấn lún nhỏ đi và nghiêng theo chỗ bấm, nhả ra thì giấy dội phồng lại, con trỏ bật về góc",
  spec: spec(DUR, {
    ...conTro(DUR, {
      con: { o: "14.4 14.4", tx: `2L -.13, 165S .8, 205L .8, 340F -2, 420O -2.25, 455L -2.25, 650G -.13, ${DUR - 3}L -.13, ${DUR - 1}L 0`, ty: `2L -.13, 165S .8, 205L .8, 340F -2, 420O -2.25, 455L -2.25, 650G -.13, ${DUR - 3}L -.13, ${DUR - 1}L 0`, s: "165S .87, 205L .87, 335F 1.06, 415O .86, 455L .86, 610G 1", r: "165S 3, 205L 3, 340F -3, 640G 0" },
      than: { o: "10.5 11.5", s: "325L 1, 415O .9, 455L .9, 590G 1.045, 720G .99, 820G 1", r: "325L 0, 415O -5, 455L -5, 600G 1.5, 740G 0" },
    }),
    ...gap(DUR, "330L 1, 440O .72, 470L .72, 620G 1.12, 780G 1"),
  }, { tron: true }),
  ve: {
    outline: netGoc(1) + net("chu1", L1) + net("chu", L2(11.3333)) + veVien(VIEN) + net("con", TRO, 2),
    "outline-duo": nenDuo(HO) + netGoc(1) + net("chu1", L1) + net("chud", L2(10.6746)) + veVien(VIEN) + mang("con", TRO, 2, 'opacity=".3"') + net("con", TRO),
    fill: trangTo(HO + netDen("chu1t", L1) + netDen("than", L2(12))) + mang("con", TROF, 2),
    "fill-duo": trangDuo(HO) + net("chu1", L1) + khoet(HO, net("than", L2(12)), "c") + mang("con", TROF),
  },
};
