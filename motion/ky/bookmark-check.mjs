import { spec, net, mang, mo, khoet, track, AN } from "./_dung.mjs";
import { tai, netDen } from "./file.mjs";
import { tach } from "../ky-td/_td.mjs";
// ---- Dùng chung cho họ bookmark-* có dấu nằm trong dải (check, minus, plus): dải vải mềm treo ở mép trên. Đầu dải ghim yên; hai mũi đuôi và đỉnh chữ V đi tự do,
// bốn cạnh là bốn nét thẳng nối các điểm đó (xoay và vẽ dài ngắn bằng d, không co giãn), nên độ dày nét không bao giờ đổi. Lòng dải là ba tam giác biến theo ba điểm. ----
export const DAI = "M19 21.6667L12 17L5 21.6667V5C5 3.5267 6.1933 2.3333 7.6667 2.3333H16.3333C17.8067 2.3333 19 3.5267 19 5V21.6667Z";
export const KHOI = "M19 22.6667C18.806 22.6667 18.6127 22.61 18.4453 22.4987L12 18.2017L5.5547 22.4987C5.248 22.7031 4.8528 22.7233 4.528 22.5481C4.2031 22.3743 4 22.0351 4 21.6667V5C4 2.9779 5.6445 1.3333 7.6667 1.3333H16.3333C18.3555 1.3333 20 2.9779 20 5V21.6667C20 22.0352 19.7969 22.3744 19.472 22.5481C19.3243 22.6276 19.1621 22.6667 19 22.6667Z";
const DAU = "M5 5C5 3.5267 6.1933 2.3333 7.6667 2.3333H16.3333C17.8067 2.3333 19 3.5267 19 5", C = 30, DO = Math.PI / 180;
const V1 = [5, 5], V2 = [19, 5], L = [5, 21.6667], R = [19, 21.6667], A = [12, 17];
const NUA = 4.5833 + (2.6667 * Math.PI) / 2, giua = (p, q, k) => [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k], M1 = giua(V1, A, 0.13), M2 = giua(V2, A, 0.13);
const so = (n) => +n.toFixed(4), tru = (p, q) => [p[0] - q[0], p[1] - q[1]], quay = ([x, y], [a, b], g) => { const c = Math.cos(g * DO), s = Math.sin(g * DO); return [a + (x - a) * c - (y - b) * s, b + (x - a) * s + (y - b) * c]; };
/**
 * Bộ phận của dải vải theo các dãy mốc (mặc định đứng yên): dua: cả dải đưa quanh mép trên (độ, âm là sang phải); vay: riêng đuôi chữ V xoay thêm quanh đỉnh của nó;
 * rut: đuôi đi dọc (âm là rút lên); xoe: hai mũi đuôi toè ra mỗi bên; sau: đỉnh chữ V đi dọc thêm so với hai mũi. Dấu gắn vào bộ phận ảo "vai" (up: "vai").
 */
export const vai = (dur, moc) => {
  const T = Object.fromEntries(["dua", "vay", "rut", "xoe", "sau"].map((k) => [k, moc[k] && track("r", moc[k], dur)])), g = (k, t) => (T[k] ? tai(T[k], t) : 0);
  const n = Math.round(dur * 0.06), LUC = Array.from({ length: n + 1 }, (_, i) => (dur * i) / n);
  const HINH = LUC.map((t) => {
    const r = g("rut", t), x = g("xoe", t), a = [12, A[1] + r + g("sau", t)], dat = (p) => quay(quay(p, a, g("vay", t)), [12, 5], g("dua", t));
    return { l: dat([L[0] - x, L[1] + r]), r: dat([R[0] + x, R[1] + r]), a: dat(a) };
  });
  const ghi = (f) => LUC.map((t, i) => `${so(t)}L ${so(f(HINH[i]))}`).join(", ");
  const HIEN = { op: `0L 0, 1L 1, ${dur - 3}L 1, ${dur - 2}L 0` };
  // Nét dài C vẽ thẳng xuống từ điểm đầu, xoay cho nhắm vào điểm cuối. Góc luôn nằm quanh góc lúc nghỉ nên không nhảy vòng.
  const canh = (p0, p, q) => ({ o: p0.join(" "), tx: ghi((h) => p(h)[0] - p0[0]), ty: ghi((h) => p(h)[1] - p0[1]), r: ghi((h) => { const [x, y] = tru(q(h), p(h)); return Math.atan2(-x, y) / DO; }), d: ghi((h) => (1 - Math.hypot(...tru(q(h), p(h))) / C) / 1.01), ...HIEN });
  // Tam giác gốc p0 q0 s0 biến thành p0 q s (p0 đứng yên).
  const tam = (p0, q0, s0, q, s) => {
    const [a, b] = tru(q0, p0), [c, d] = tru(s0, p0), D = a * d - b * c, M = (h) => { const [e, f] = tru(q(h), p0), [i, j] = tru(s(h), p0); return tach((e * d - i * b) / D, (f * d - j * b) / D, (i * a - e * c) / D, (j * a - f * c) / D); };
    return { o: p0.join(" "), ...Object.fromEntries(["r", "k", "sx", "sy"].map((k) => [k, ghi((h) => M(h)[k])])), ...HIEN };
  };
  // Cạnh toè ra ngoài thì bắt đầu cao hơn trên góc bo, đúng chỗ nó tiếp xúc với cung tròn, để vai dải không gãy khấc (gocBo: góc ấy, cũng là phần góc bo rút đi). h: -1 bên trái, 1 bên phải.
  const gocBo = (h, m) => { const [x, y] = [(m[0] - 12) * h - 4.3333, m[1] - 5]; let a = 0, b = Math.PI / 3; if (x <= 2.6667) return 0; for (let i = 0; i < 24; i++) { const c = (a + b) / 2; if (x * Math.cos(c) - y * Math.sin(c) > 2.6667) a = c; else b = c; } return a; };
  const vaiBo = (h, m) => { const a = gocBo(h, m); return [12 + h * (4.3333 + 2.6667 * Math.cos(a)), 5 - 2.6667 * Math.sin(a)]; };
  const cao = 0.28; // dấu nằm ở 28% chiều dài dải tính từ mép trên
  return {
    yen: { o: "12 12", op: `0L 1, 1L 0, ${dur - 3}L 0, ${dur - 2}L 1` }, dau0: { o: "12 12", ...HIEN },
    dt: { o: "12 5", d: ghi((h) => (2.6667 * gocBo(-1, h.l)) / NUA / 1.01), ...HIEN }, dp: { o: "12 5", d: ghi((h) => (2.6667 * gocBo(1, h.r)) / NUA / 1.01), ...HIEN },
    m1: canh(M1, (h) => giua(V1, h.a, 0.13), (h) => giua(V1, h.a, 0.84)), m2: canh(M2, (h) => giua(V2, h.a, 0.13), (h) => giua(V2, h.a, 0.84)),
    ct: canh(V1, (h) => vaiBo(-1, h.l), (h) => h.l), cp: canh(V2, (h) => vaiBo(1, h.r), (h) => h.r), vt: canh(L, (h) => h.l, (h) => h.a), vp: canh(R, (h) => h.r, (h) => h.a),
    t1: tam(V1, L, A, (h) => h.l, (h) => h.a), t2: tam(V1, V2, A, () => V2, (h) => h.a), t3: tam(V2, R, A, (h) => h.r, (h) => h.a),
    vai: { o: "12 9.6667", tx: ghi((h) => ((h.l[0] + h.r[0]) / 2 - 12) * cao), r: ghi((h) => Math.atan2(24 - h.l[0] - h.r[0], h.l[1] + h.r[1] - 10) / DO) },
  };
};
// Đoạn h2h-2h-2 nằm ở phần không bao giờ vẽ tới, chỉ để nới khung bao: nét thẳng đứng tuyệt đối bị Chromium cắt sát khung bao nên mất khử răng cưa.
const doc = (p, [x, y]) => [p, `M${so(x)} ${so(y)}V${so(y + C - 6)}h2h-2h-2`], CANH = [["dt", "M12.25 2.3333H7.6667C6.1933 2.3333 5 3.5267 5 5"], ["dp", "M11.75 2.3333H16.3333C17.8067 2.3333 19 3.5267 19 5"], doc("ct", V1), doc("cp", V2), doc("vt", L), doc("vp", R)];
// Hai nửa đầu dải gặp nhau bằng đầu cắt phẳng, chỉ chồng 0,5, để giữa mép trên không có chấm đậm.
const vien = (c = 1) => CANH.map(([p, d]) => (p[0] === "d" ? net(p, d, c, AN).replace('linecap="round"', 'linecap="butt"') : net(p, d, c, AN))).join("");
// Lòng dải: đầu dải và ba tam giác, viền thêm nét 1 để lấn dưới nét viền; hai chỗ nối giữa các tam giác lót một nét 3 (m1, m2), không hở sọc ở cỡ nhỏ.
const long = (c) => [["dau0", DAU + "L17.5 8H6.5Z"], ["t1", `M${V1}L${L}L${A}Z`], ["t2", `M${V1}L${V2}L${A}Z`], ["t3", `M${V2}L${R}L${A}Z`]].map(([p, d]) => mang(p, d, c, `${AN} stroke-linejoin="round" stroke-width="1" ${c === 2 ? 'stroke="var(--hi-c2,currentColor)"' : 'stroke="currentColor"'}`)).join("") + [doc("m1", M1), doc("m2", M2)].map(([p, d]) => net(p, d, c, AN).replace('stroke-width="2"', 'stroke-width="3"')).join("");
/** Bốn style: dau(ve, style) vẽ các nét của dấu bằng ve(bộ phận, đường nét, thuộc tính thêm). */
export const veVai = (dau) => ({
  outline: net("yen", DAI) + vien() + dau((p, d, t) => net(p, d, 2, t), "outline"),
  "outline-duo": mo(0.3, mang("yen", DAI, 2), long(2)) + net("yen", DAI) + vien() + dau((p, d, t) => net(p, d, 1, t), "outline-duo"),
  fill: khoet(dau((p, d, t) => netDen(p, d, 2, t), "fill"), mang("yen", KHOI) + long(1) + vien(), "n"),
  "fill-duo": mo(0.4, mang("yen", KHOI, 2), long(2), vien(2)) + dau((p, d, t) => net(p, d, 1, t), "fill-duo"),
});

// ---- bookmark-check ----
const DUR = 900;
export default {
  y: "Nét tích rụt lại tì xuống làm dải vải chùng sang trái, rồi quất vọt lên hết cỡ hất cả dải vung sang phải như lá cờ treo bị giật, đuôi chữ V đi trễ rồi văng theo, dải đưa ngược về một nhịp nhỏ rồi rủ yên",
  spec: spec(DUR, {
    ...vai(DUR, {
      dua: "150O 4, 200L 4, 400O -12, 435L -12, 610G 4.5, 770G -1, 870G 0",
      vay: "200L 0, 290G 7, 440G -7, 610G 5, 760G -2, 870G 0",
      rut: "150O -1, 200L -1, 400O -1.3, 435L -1.3, 610G -.6, 800G 0",
    }),
    tich: { o: "10.808 12.6667", up: "vai", d: "150S .5, 200L .5, 350S 0", s: "150O .92, 200L .92, 355O 1.06, 435L 1.06, 580G .96, 710G 1", ty: "150O .1, 200L .1, 355O -.4, 435L -.4, 600G 0", tx: "200L 0, 355O -.35, 435L -.35, 600G 0", r: "200L 0, 380O 3, 435L 3, 600G -1, 740G 0" },
  }, { tron: true }),
  ve: veVai((ve) => ve("tich", "M8.6627 10.6667L10.808 12.6667L15.3373 6.6667")),
};
