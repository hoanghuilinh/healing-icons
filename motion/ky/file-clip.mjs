import { spec, net, mang, den, track, AN } from "./_dung.mjs";
import { gap, khung, tai, netGoc, nenDuo, trangTo, trangDuo, netDen } from "./file.mjs";
import { chia, dodai } from "./link-2-slash.mjs";
// ===== Dùng chung cho các trang giấy khuyết góc dưới phải (file-clip, file-feather, file-music) =====
/** Điểm của bộ phận p lúc t: (t) => ([x, y]) => [x, y], đúng thứ tự dời, xoay, xiên, co giãn của máy chạy. */
export const diemTheo = (dur, p) => {
  const [ox, oy] = p.o.split(" ").map(Number), T = Object.fromEntries(["tx", "ty", "r", "k", "s", "sx", "sy"].filter((k) => p[k]).map((k) => [k, track(k, p[k], dur)])), v = (k, t, n) => (T[k] ? tai(T[k], t) : n);
  return (t) => {
    const g = (v("r", t, 0) * Math.PI) / 180, c = Math.cos(g), s = Math.sin(g), e = v("s", t, 1), a = v("sx", t, 1) * e, b = v("sy", t, 1) * e, k = Math.tan((v("k", t, 0) * Math.PI) / 180), X = ox + v("tx", t, 0), Y = oy + v("ty", t, 0);
    return ([x, y]) => { const q = (y - oy) * b, p1 = (x - ox) * a + q * k; return [X + p1 * c - q * s, Y + p1 * s + q * c]; };
  };
};
const cach = ([x, y], d) => { let m = Infinity; d.forEach(([a, b], i) => { const [e, f] = d[Math.max(0, i - 1)], u = a - e, w = b - f, k = u || w ? Math.min(1, Math.max(0, ((x - e) * u + (y - f) * w) / (u * u + w * w))) : 0; m = Math.min(m, Math.hypot(x - e - k * u, y - f - k * w)); }); return m; };
/** Các điểm trên một đường (M, L, H, V, C viết hoa), cách nhau khoảng b đơn vị. */
export const rai = (d, b = 0.08) => {
  const P = []; let x = 0, y = 0;
  for (const [, c, n] of d.matchAll(/([MLHVC])([^MLHVC]*)/g)) {
    const v = n.match(/-?[\d.]+/g).map(Number), q = c === "H" ? [v[0], y] : c === "V" ? [x, v[0]] : v;
    if (c === "M") { [x, y] = q; P.push([x, y]); continue; }
    for (let i = 0; i < q.length; i += c === "C" ? 6 : 2) {
      const [e, f, g, h, X, Y] = c === "C" ? q.slice(i, i + 6) : [x + (q[i] - x) / 3, y + (q[i + 1] - y) / 3, x + ((q[i] - x) * 2) / 3, y + ((q[i + 1] - y) * 2) / 3, q[i], q[i + 1]], N = Math.max(1, Math.ceil(Math.hypot(X - x, Y - y) / b)), B = (k, a0, a1, a2, a3) => (1 - k) ** 3 * a0 + 3 * (1 - k) ** 2 * k * a1 + 3 * (1 - k) * k * k * a2 + k ** 3 * a3;
      for (let j = 1; j <= N; j++) P.push([B(j / N, x, e, g, X), B(j / N, y, f, h, Y)]);
      [x, y] = [X, Y];
    }
  }
  return P;
};
/** Đầu một nét của trang luôn đi sát mép khoảng hở quanh vật: vật tới gần thì nét rút, vật rời đi thì nét mọc ra.
 * than: bộ phận than; duong: nét dài hết cỡ; dau: chỗ đầu nét lúc nghỉ; ho(t): khoảng hở lúc t, mỗi mảnh { d: đường gấp khúc, r: nửa bề rộng }; khe: tâm đầu nét cách mép khoảng hở ít nhất bao nhiêu; v: đi nhiều nhất mấy đơn vị mỗi khung hình. */
export const dauNet = (dur, { than, duong, dau: [ex, ey], ho, khe = 0.97, v = 1.6 }) => {
  const M = diemTheo(dur, than), n = Math.round(dur * 0.06), P = rai(duong), L = dodai(duong), D = [0];
  for (let i = 1; i < P.length; i++) D.push(D[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const i0 = P.reduce((m, p, i) => (Math.hypot(p[0] - ex, p[1] - ey) < Math.hypot(P[m][0] - ex, P[m][1] - ey) ? i : m), 0), bat = Math.max(1, P.findIndex((_, i) => D[i] > D[i0] * 0.05));
  const xa = (p, t) => { const m = M(t)(p); return Math.min(...ho(t).map(({ d, r }) => cach(m, d) - r)); }, x0 = xa(P[i0], 0) - 1e-3;
  const S = Array.from({ length: n + 1 }, (_, k) => {
    if (!k || k === n) return D[i0];
    const t = (dur * k) / n, nho = x0 + (khe - x0) * Math.min(1, k / 6, (n - k) / 6), H = ho(t), m = M(t), h = (i) => Math.min(...H.map(({ d, r }) => cach(m(P[i]), d) - r));
    let g = h(bat);
    for (let i = bat + 1; i < P.length; i++) { const u = h(i); if (u < nho) return D[i - 1] + (D[i] - D[i - 1]) * Math.min(1, Math.max(0, (g - nho) / (g - u || 1))); g = u; }
    return L;
  });
  const E = S.map((_, i) => Math.min(...S.map((s, j) => s + v * Math.abs(i - j))));
  return khung(dur, than.o, "than", (t) => { const x = (t / dur) * n, i = Math.min(n - 1, Math.floor(x)); return { d: (1 - (E[i] + (E[i + 1] - E[i]) * (x - i)) / L) / 1.01 }; });
};
export const PHAI = "M6.3333 2.3333H13.7813C14.1347 2.3333 14.4733 2.4733 14.724 2.724L19.9427 7.9427C20.1933 8.1933 20.3333 8.532 20.3333 8.8853V19C20.3333 20.4733 19.14 21.6667 17.6667 21.6667";
export const DUOI = "M6.3333 2.3333C4.86 2.3333 3.6667 3.528 3.6667 5V19C3.6667 20.472 4.86 21.6667 6.3333 21.6667H17.6667";
/** Viền trang khuyết góc: lúc nghỉ là nét gốc (yen), lúc động là hai nét dài mà đầu nét né vật. phai, duoi: chỗ hai đầu nét lúc nghỉ. */
export const vienHo = (dur, { than, phai, duoi, ho, khe }) => {
  const op = `0L 0, 1L 1, ${dur - 3}L 1, ${dur - 2}L 0`;
  return { yen: { o: than.o, up: "than", op: `0L 1, 1L 0, ${dur - 3}L 0, ${dur - 2}L 1` }, phai: { ...dauNet(dur, { than, duong: PHAI, dau: phai, ho, khe }), op }, duoi: { ...dauNet(dur, { than, duong: DUOI, dau: duoi, ho, khe }), op } };
};
export const netVien = (goc) => net("yen", goc) + net("phai", chia(PHAI), 1, AN) + net("duoi", chia(DUOI), 1, AN);
// ===== Kẹp giấy =====
// Dây kẹp chia ba khúc: vòng trên (cả lưỡi trong), chân nối đổi độ dài thật, vòng ngoài. Kẹp nén rồi bung như lò xo mà nét không đổi độ dày.
const VONG = "M19.6667 19V16.3333C19.6667 15.4133 18.92 14.6667 18 14.6667 17.08 14.6667 16.3333 15.4133 16.3333 16.3333V17.6", NGOAI = "M16.3333 18.4V19.6667C16.3333 21.508 17.8253 23 19.6667 23C21.508 23 23 21.508 23 19.6667V17", CHAN = "M16.3333 16.3333V19.6667";
const phang = (s) => s.replace('linecap="round"', 'linecap="butt"');
// Đầu lưỡi và đầu dây ngoài vẫn tròn: thêm chấm nét ngắn đầu tròn đè lên.
const kep = (c) => phang(net("chan", CHAN, c)) + phang(net("vong", VONG, c)) + phang(net("kep", NGOAI, c)) + net("vong", "M19.6667 19V17", c) + net("kep", "M23 19V17", c);
/** Khoảng hở quanh kẹp, bên phải và bên dưới mở hẳn ra ngoài trang nên không sót gai nhọn. */
const HO = den("vong", "M13.3333 18.9V16.3333A4.6667 4.6667 0 0 1 21.3333 13.0689H30V18.9Z") + den("kep", "M13.3333 19.6667V17.6A4.6667 4.6667 0 0 1 22.6667 17.6H30V26H19.6667A6.3333 6.3333 0 0 1 13.3333 19.6667Z");
const TIM_V = rai("M19.6667 16.3333C19.6667 15.4133 18.92 14.6667 18 14.6667C17.08 14.6667 16.3333 15.4133 16.3333 16.3333", 0.4), TIM_N = rai("M16.3333 17.3V19.6667C16.3333 21.508 17.8253 23 19.6667 23", 0.4);
/** Mọi bộ phận. g: động tác của cả kẹp; co: vòng trên so với vòng ngoài, dương là nén xuống; than: trang giấy. */
export const kepCan = (dur, { g, co, than }) => {
  const C = track("ty", co, dur), K = { o: "19.6667 19.6667", ...g }, mk = diemTheo(dur, K), mv = (t) => ([x, y]) => mk(t)([x, y + tai(C, t)]);
  const ho = (t) => [{ d: TIM_V.map(mv(t)), r: 3 }, { d: TIM_N.map(mk(t)), r: 3 }, { d: [[23, 19.6667], [23, 17]].map(mk(t)), r: 2.25 }], dong = (dau, khe) => dauNet(dur, { than, duong: `M7.6667 13H${dau}`, dau: [dau, 13], ho, khe });
  return {
    than, kep: K, vong: { o: "19.6667 19.6667", up: "kep", ty: co }, chan: khung(dur, "16.3333 19.6667", "kep", (t) => ({ sy: (3.3333 - tai(C, t)) / 3.3333 })),
    ...vienHo(dur, { than, phai: [20.3333, 11.1804], duoi: [12.6177, 21.6667], ho }), chu: dong(13.6667), chut: dong(12.3333, 1.6),
  };
};
const VIEN = "M20.3333 11.1804V8.8855C20.3333 8.532 20.1933 8.1921 19.9427 7.9428L14.724 2.724C14.4733 2.4733 14.1347 2.3333 13.7813 2.3333H6.3333C4.86 2.3333 3.6667 3.528 3.6667 5V19C3.6667 20.472 4.86 21.6667 6.3333 21.6667H12.6177", L1 = "M7.6667 9H10.3333", L2 = "M7.6667 13H13.6667", L2D = "M7.6667 13H13.3939", L2T = "M7.6667 13H12.3333";
const DUR = 900;
export default {
  y: "Kẹp giấy nén mình như lò xo rồi trượt vút lên cắn sâu vào góc trang, vòng đầu tới trước, thân kẹp dồn theo, mép giấy bị cắn oằn xéo lên, góc giấy gập phất trễ, rồi kẹp nới về chỗ",
  spec: spec(DUR, {
    ...kepCan(DUR, {
      g: { tx: `30L -.13, 185L -.13, 350F -1.7, 405O -2.2, 455L -2.2, 640G -.13, ${DUR - 3}L -.13, ${DUR - 1}L 0`, ty: `30L -.13, 185L -.13, 350F -2.1, 405O -2.7, 455L -2.7, 640G -.3, 780G -.13, ${DUR - 3}L -.13, ${DUR - 1}L 0`, r: "185L 0, 400O -8, 455L -8, 640G 0" },
      co: "150O 1.35, 185L 1.35, 320F -1, 420O .6, 560G -.25, 700G 0",
      than: { o: "4 22.6667", r: "305L 0, 430O -4.5, 480L -4.5, 660G 1, 810G 0", k: "305L 0, 430O -7, 480L -7, 660G 2, 810G 0", sy: "305L 1, 430O .95, 480L .95, 660G 1.01, 810G 1" },
    }),
    ...gap(DUR, "330L 1, 470O .45, 510L .45, 690G 1.08, 820G 1"),
  }, { tron: true }),
  ve: {
    outline: netGoc(1) + net("than", L1) + net("chu", L2) + netVien(VIEN) + kep(2),
    "outline-duo": nenDuo(HO) + netGoc(1) + net("than", L1) + net("chu", L2D) + netVien(VIEN) + kep(1),
    fill: trangTo(HO + netDen("than", L1) + netDen("chut", L2T)) + kep(2),
    "fill-duo": trangDuo(HO) + net("than", L1) + net("chut", L2T) + kep(1),
  },
};
