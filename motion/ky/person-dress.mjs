import { net, mang, mo, AN } from "./_dung.mjs";
import { spec, doc, ghi, tach } from "../ky-td/_td.mjs";
// Người dựng lại thành khớp: thân, hai tà váy (hoặc hai cánh tay) gập quanh vai và eo, chân dài ngắn theo thân, đầu. Lúc nghỉ dùng đúng path gốc, chỉ đổi sang khớp khi đang động.
const PI = Math.PI / 180, so = (n) => +n.toFixed(3);
const nhan = ([a, b, c, d, e, f], [A, B, C, D, E, F]) => [a * A + c * B, b * A + d * B, a * C + c * D, b * C + d * D, a * E + c * F + e, b * E + d * F + f];
const doi = (x, y) => [1, 0, 0, 1, x, y];
const quay = (g, x, y) => { const c = Math.cos(g * PI), s = Math.sin(g * PI); return nhan(nhan(doi(x, y), [c, s, -s, c, 0, 0]), doi(-x, -y)); };
const co = (sx, sy, x, y) => [sx, 0, 0, sy, x - sx * x, y - sy * y];
const diem = ([a, b, c, d, e, f], x, y) => [a * x + c * y + e, b * x + d * y + f];
/** Đoạn thẳng gốc từ a tới b, đưa tới từ A tới B, bề dày nét giữ nguyên theo hệ số day. */
const noi = (a, b, A, B, day) => {
  const g0 = Math.atan2(b[1] - a[1], b[0] - a[0]), g = Math.atan2(B[1] - A[1], B[0] - A[0]), k = Math.hypot(B[0] - A[0], B[1] - A[1]) / Math.hypot(b[0] - a[0], b[1] - a[1]);
  const m = nhan([Math.cos(g), Math.sin(g), -Math.sin(g), Math.cos(g), A[0], A[1]], nhan([k, 0, 0, day, 0, 0], [Math.cos(g0), -Math.sin(g0), Math.sin(g0), Math.cos(g0), 0, 0]));
  return nhan(m, doi(-a[0], -a[1]));
};
// Toạ độ x tính từ trục người. V: tâm bo vai, K: các khớp trên cạnh váy, E, C: chỗ hết góc bo gấu và tâm, bán kính của góc đó, H: chỗ chân gặp gấu, G: đầu trong của mảng gấu ở bản tô, F: đầu ống chân.
// Cạnh váy A chia năm đoạn đều để cong mềm, không gãy góc.
const chiaCanh = ([x, y], [X, Y]) => [0.12, 0.26, 0.4, 0.54].map((u) => [so(x + (X - x) * u), so(y + (Y - y) * u)]);
const NA = [-3.22, 10.137], DA = [-4.0136, 9.2264];
const DAM = {
  n: { V: [-1.917, 10.497], K: chiaCanh(NA, [-5.433, 18.156]), E: [-4.79, 19], C: [-4.79, 18.334, 0.666], H: [-2.666, 19], F: [-2.434, 21.777] },
  d: { V: [-1.9, 9.78], K: chiaCanh(DA, [-6.3986, 17.8883]), E: [-4.7919, 19.9989], C: [-4.7919, 18.332, 1.667], H: [-3.5866, 19.9989], G: [-1.8, 19.9989], F: [-3.4319, 21.86] },
};
const THUONG = {
  n: { V: [-1.96, 10.485], K: [], E: [-4.3467, 15.8547], C: [-4.1653, 15.219, 0.661], H: [-2.669, 16.333], F: [-2.4, 21.733] },
  d: { V: [-1.77, 9.83], K: [], E: [-4.6193, 16.8159], C: [-4.163, 15.2186, 1.661], H: [-3.63, 17.0985], G: [-1.8, 17.621], F: [-3.3953, 21.7825] },
};
const KHONG = { s: "0L 1" };
/**
 * Khớp của người. Mỗi giá trị là một dãy mốc: s co cả người quanh gót, gx gy dời cả người, ng nghiêng quanh gót, dy bx thân hạ và lệch so với bàn chân,
 * ngh thân nghiêng quanh hông, hx hy hr đầu so với thân;
 * góc xoè (dương là ra ngoài) bên trái và phải: t0 p0 quanh vai, t1 p1 tổng nửa trên của váy, t2 p2 tổng nửa dưới tới gấu.
 */
export const nguoi = (dur, cx, dam, p) => {
  const f = {}, g = (k) => (f[k] ??= p[k] ? doc(k[0] === "s" ? "s" : "x", p[k], dur) : () => (KHONG[k] ? 1 : 0)), op = `0L 0, 1L 1, ${dur - 3}L 1, ${dur - 2}L 0`, parts = { yen: { o: "12 12", op: `0L 1, 1L 0, ${dur - 3}L 0, ${dur - 2}L 1` } };
  const them = (ten, x, y, mt, an = true) => {
    const nho = new Map(), lay = (t) => { let v = nho.get(t); if (!v) { const [a, b, c, d, e, h] = mt(t), P = diem([a, b, c, d, e, h], x, y); v = { ...tach(a, b, c, d), tx: P[0] - x, ty: P[1] - y }; nho.set(t, v); } return v; };
    const o = { o: `${so(x)} ${so(y)}` };
    for (const k of ["tx", "ty", "r", "k", "sx", "sy"]) { const n = k[0] === "s" ? 1 : 0, d = ghi((t) => lay(t)[k], dur); if (d.split(", ").some((m) => Math.abs(+m.split(" ")[1] - n) > 0.004)) o[k] = d; }
    parts[ten] = an ? { ...o, op } : o;
  };
  // Nghiêng quanh gót thì mép bàn chân bên thấp chìm xuống đất: nhấc lên đúng bấy nhiêu.
  const ca = (t) => nhan(nhan(doi(g("gx")(t), g("gy")(t) - 2.6 * Math.abs(Math.sin(g("ng")(t) * PI))), quay(g("ng")(t), cx, 24)), co(g("s")(t), g("s")(t), cx, 24));
  const than = (yH) => (t) => nhan(ca(t), nhan(doi(g("bx")(t), g("dy")(t)), quay(g("ngh")(t), cx, yH)));
  const B0 = than(18);
  them("dau", cx, 3.3333, (t) => nhan(B0(t), nhan(doi(g("hx")(t), g("hy")(t)), quay(g("hr")(t), cx, 7))), false);
  for (const [v, G] of Object.entries(dam ? DAM : THUONG)) {
    const xoe = (b, n) => (t) => { let m = B0(t); const d = b === "t" ? 1 : -1; [G.V, ...G.K].slice(0, n + 1).forEach(([x, y], i) => { m = nhan(m, quay(d * (i ? g(b + (i < 3 ? 1 : 2))(t) / 2 : g(b + 0)(t)), cx + d * x, y)); }); return m; };
    them(`${v}than`, cx, 12, B0);
    them(`${v}ban`, cx, 24, ca);
    for (const b of ["t", "p"]) {
      const d = b === "t" ? 1 : -1, cuoi = G.K.length;
      for (let i = 0; i <= cuoi; i++) them(v + b + i, cx + d * (i ? G.K[i - 1] : G.V)[0], (i ? G.K[i - 1] : G.V)[1], xoe(b, i));
      const H = [cx + d * G.H[0], G.H[1]], E = [cx + d * G.E[0], G.E[1]], F = [cx + d * G.F[0], G.F[1]];
// Gấu là tiếp tuyến kẻ từ chân tới góc bo, nên xoè hay túm đều không có khấc.
      const Q = G.G ? [cx + d * G.G[0], G.G[1]] : H;
      const tiep = (t) => {
        const a = diem(B0(t), ...Q), c = diem(xoe(b, cuoi)(t), cx + d * G.C[0], G.C[1]), r = G.C[2] * g("s")(t), x = c[0] - a[0], y = c[1] - a[1], D = Math.max(Math.hypot(x, y), r * 1.05), l = Math.sqrt(D * D - r * r), w = Math.atan2(y, x) - d * Math.asin(r / D);
        return [a, [a[0] + l * Math.cos(w), a[1] + l * Math.sin(w)]];
      };
      them(`${v}${b}g`, Q[0], Q[1], (t) => noi(Q, E, ...tiep(t), g("s")(t)));
      if (v === "n") them(`n${b}h`, E[0], E[1], (t) => { const [, T] = tiep(t), s = g("s")(t); return nhan(doi(T[0] - E[0], T[1] - E[1]), co(s, s, ...E)); });
      if (v === "n") them(`n${b}c`, F[0], F[1], (t) => noi(F, H, diem(ca(t), ...F), diem(B0(t), ...H), g("s")(t)));
    }
    if (v === "d") { const yF = G.F[1], L = yF - G.H[1]; them("dchan", cx, yF, (t) => { const u = g("bx")(t), w = g("dy")(t); return nhan(ca(t), [1, 0, -u / L, 1 - w / L, (u / L) * yF, (w / L) * yF]); }); }
  }
  return parts;
};
/** Bản trong khung: lùi 0,24 khỏi mép khi đang động, nhả êm ở cuối. */
export const lui = (dur) => ({ root: { o: "12 12", s: `40O .98, ${dur - 70}L .98, ${dur}S 1` } });
/** Mũi tên dọc: ngon là quãng dời của đầu nhọn, duoi của đuôi (cùng trục y), huong 1 là chỉ xuống. */
export const tenDoc = (dur, huong, ngon, duoi, tx) => {
  const a = doc("x", ngon, dur), b = doc("x", duoi, dur), y = 12 + 5.3333 * huong, op = `0L 0, 1L 1, ${dur - 3}L 1, ${dur - 2}L 0`;
  const mui = { o: `19 ${y}`, ty: ngon, ...(tx ? { tx } : {}) }, can = { ...mui, sy: ghi((t) => 1 + ((a(t) - b(t)) * huong) / 10.6667, dur) };
  return { mui, can, dmui: { ...mui, op }, dcan: { ...can, op } };
};
const CAP = /(-?(?:\d+\.?\d*|\.\d+)) (\d+\.?\d*)/g;
const P = (cx, s) => s.replace(CAP, (_, x, y) => ` ${so(cx + +x)} ${y}`), guong = (s) => s.replace(CAP, (_, x, y) => ` ${so(-x)} ${y}`);
// Cung bo ở nét, viết bằng các đoạn 6 độ: từ điểm p quay quanh tâm t từ góc a tới góc b. Đầu cung vai tĩnh và cung gấu để ngắn, phần còn lại do mảnh xoay và đầu nét tròn phủ, nên không lòi mấu vào lòng khi gập.
const cung = ([x, y], [tx, ty], a, b) => { const R = Math.hypot(x - tx, y - ty), g = Math.atan2(y - ty, x - tx) / PI, n = Math.ceil(Math.abs(b - a) / 6); return Array.from({ length: n + 1 }, (_, i) => { const u = (g + a + ((b - a) * i) / n) * PI; return `${so(tx + R * Math.cos(u))} ${so(ty + R * Math.sin(u))}`; }).join("L"); };
const NT = [-3.2373, 10.0813], vaiNet = (p, t, giua) => `M${cung(p, t, 40, 66)}L${giua}`, guongDau = (s) => s.split("L").reverse().map((q) => { const [x, y] = q.split(" "); return `${so(-x)} ${y}`; }).join("L");
// Mảnh vẽ, x tính từ trục người, chỉ viết bên trái.
const MANH = {
  dam: {
    vai: vaiNet(NA, DAM.n.V, `-2.124 9.1693C-1.3187 9.044-.6 9.0053 0 9.0053.7947 9.0053 1.5134 9.0747 2.1387 9.172L${guongDau(cung(NA, DAM.n.V, 40, 66))}`),
    nt: [NA, ...DAM.n.K].map((k, i, l) => `M${i ? k.join(" ") : cung(NA, DAM.n.V, 52, 0)}L${i < 4 ? l[i + 1].join(" ") : cung([-5.433, 18.156], DAM.n.C, 0, -90)}`),
    goi: "M-2.666 19L-2.665 19M2.666 19L2.665 19", gau: "M-2.666 19L-4.79 19", nut: "M-4.79 19L-4.789 19", ong: "M-2.434 21.777L-2.666 19",
    ban: "M-2.434 21.777C-2.3767 22.4677-1.7993 23-1.1047 23L1.1086 23C1.8019 23 2.3766 22.468 2.434 21.777",
    dv: "M-4.0136 9.2264C-3.7696 8.3397-3.0203 7.6771-2.1056 7.5344-.595 7.2997.6307 7.2997 2.1321 7.5371 3.0361 7.6771 3.7788 8.3424 4.0228 9.2277L4 10.5L3.4 19.9L2.7 20.9L-2.7 20.9L-3.4 19.9L-4 10.5Z",
    dt: [DA, ...DAM.d.K].map((k, i, l) => { const q = l[i + 1]; return `M${k.join(" ")}L${q ? `${q.join(" ")}L${so(q[0] + 3)} ${so(q[1] + 2)}L-1 ${so(q[1] + 2.7)}` : "-6.3986 17.8883C-6.5373 18.3936-6.4359 18.9229-6.1186 19.3416-5.7999 19.7589-5.3173 19.9989-4.7919 19.9989L-2.4 18"}L-1 ${so(k[1] - (i ? 0.5 : -0.6))}Z`; }),
    dg: "M-1.8 19.9989L-4.7919 19.9989L-4.7919 18.332L-3.4 12.5L-1.8 12.5Z",
    chan: "M-3.74 18.2L-3.4319 21.8603L-3.1 22.2L3.1 22.2L3.4319 21.8603L3.74 18.2Z",
    tam: [-1.9, 9.78, 2.19], goc: DAM.d.C,
    dban: "M-3.4319 21.8603C-3.3306 23.0603-2.3093 23.9989-1.1066 23.9989L1.1067 23.9989C2.3107 23.9989 3.3321 23.0589 3.4321 21.8603L2.8 20.6L-2.8 20.6Z",
  },
  thuong: {
    vai: vaiNet(NT, THUONG.n.V, `-2.168 9.1747C-1.3453 9.044-.6107 9.004 0 9.004.808 9.004 1.5387 9.076 2.1707 9.176L${guongDau(cung(NT, THUONG.n.V, 40, 66))}`),
    nt: [`M${cung(NT, THUONG.n.V, 52, 0)}L${cung([-4.7973, 15.02], THUONG.n.C, 0, -80)}`],
    goi: "M-2.669 16.333L-2.668 16.333M2.669 16.333L2.668 16.333", gau: "M-2.669 16.333L-4.3467 15.8547", nut: "M-4.3467 15.8547L-4.3457 15.8547", ong: "M-2.4 21.733L-2.669 16.333",
    ban: "M-2.4 21.733C-2.364 22.4427-1.7787 23-1.068 23L1.0626 23C1.7733 23 2.3586 22.4427 2.4 21.733",
    dv: "M-4.0031 9.1291C-3.7364 8.2851-3.0218 7.6745-2.1364 7.5358-.6071 7.2931.5804 7.2785 2.1164 7.5212 3.0004 7.6625 3.7151 8.2785 3.9831 9.1292L3.8 10.5L3 16.9L-3 16.9L-3.8 10.5Z",
    dt: ["M-4.0031 9.1291L-5.7486 14.7185C-5.886 15.1505-5.8443 15.6079-5.63 16.0039-5.4153 16.4025-5.0566 16.6905-4.6193 16.8159L-1.5 15.5L2.5 12L-1.77 9.83Z"],
    dg: "M-1.8 17.621L-4.6193 16.8159L-4.163 15.2186L-1.8 14Z",
    chan: "M-3.785 14L-3.3953 21.7825L-3 22.2L3 22.2L3.3953 21.7825L3.785 14Z",
    tam: [-1.77, 9.83, 2.33], goc: THUONG.d.C,
    dban: "M-3.3953 21.7825C-3.334 23.0265-2.31 23.9999-1.0646 23.9999L1.066 23.9999C2.3114 23.9999 3.334 23.0265 3.3967 21.7825L2.8 20.4L-2.8 20.4Z",
  },
};
// Đĩa bo vai của bản tô (tam: x, y, bán kính): vai xoay quanh tâm đĩa nên mép luôn trơn.
const dia = (cx, x, y, r, chieu) => `M${so(cx + x - r)} ${y}a${r} ${r} 0 1 ${chieu} ${2 * r} 0a${r} ${r} 0 1 ${chieu} ${-2 * r} 0Z`;
const PHANG = AN + ' style="stroke-linecap:butt"';
/** Bốn style. goc: path gốc { dau (nét), than (nét), dauT, thanT (tô) }; ten: { mui, can, tenT } nếu có mũi tên (can dừng trước mũi nhọn 0,5 để đầu tròn không ló ra khi thân tên giãn). */
export const veNguoi = (cx, dam, goc, ten) => {
  const M = MANH[dam ? "dam" : "thuong"], hai = (f) => f("t", (s) => P(cx, s)) + f("p", (s) => P(cx, guong(s)));
  const NET = net("yen", goc.than) + hai((b, q) => net(`n${b}c`, q(M.ong), 1, PHANG) + net(`n${b}g`, q(M.gau), 1, PHANG) + net(`n${b}h`, q(M.nut), 1, AN) + M.nt.map((s, i) => net(`n${b}${i}`, q(s), 1, AN)).join("")) + net("nthan", P(cx, M.goi + M.vai), 1, AN) + net("nban", P(cx, M.ban), 1, AN);
  const TO = (c) => mang("yen", goc.thanT, c) + mang("dchan", P(cx, M.chan), c, AN) + mang("dban", P(cx, M.dban), c, AN) + mang("dthan", P(cx, M.dv) + dia(cx, ...M.tam, 1) + dia(cx, -M.tam[0], ...M.tam.slice(1), 1), c, AN) + hai((b, q) => M.dt.map((s, i) => mang(`d${b}${i}`, q(s) + (M.dt[i + 1] ? "" : b === "t" ? dia(cx, ...M.goc, 0) : dia(cx, -M.goc[0], ...M.goc.slice(1), 1)), c, AN)).join("") + mang(`d${b}g`, q(M.dg), c, AN));
  const MUI = (c) => (ten ? net("can", ten.can, c) + net("mui", ten.mui, c) : ""), DAC = (c) => (ten ? mang("yen", ten.tenT, c) + net("dcan", ten.can, c, AN) + net("dmui", ten.mui, c, AN) : "");
  return {
    outline: NET + net("dau", goc.dau, 2) + MUI(2),
    "outline-duo": mang("dau", goc.dau, 2, 'opacity=".3"') + NET + net("dau", goc.dau) + MUI(1),
    fill: TO(1) + mang("dau", goc.dauT, 2) + DAC(2),
    "fill-duo": ten ? mo(0.4, TO(2)) + mang("dau", goc.dauT, 2, 'opacity=".4"') + DAC(1) : mo(0.4, TO(2)) + mang("dau", goc.dauT),
  };
};
const DAU = "M12.0013 5.6667C13.29 5.6667 14.3347 4.622 14.3347 3.3333 14.3347 2.0447 13.29 1 12.0013 1 10.7127 1 9.668 2.0447 9.668 3.3333 9.668 4.622 10.7127 5.6667 12.0013 5.6667Z", DAUT = "M12.0003 6C13.6572 6 15.0003 4.6569 15.0003 3 15.0003 1.3431 13.6572 0 12.0003 0 10.3435 0 9.0003 1.3431 9.0003 3 9.0003 4.6569 10.3435 6 12.0003 6Z";
export default {
  y: "Xoay múa: người nhún xuống vặn váy về một bên, rồi vươn cao lên, váy bung xoè rộng và đảo từ bên này sang bên kia theo vòng xoay, người hạ xuống trước, váy khép về sau",
  spec: spec(1000, { ...lui(1000), ...nguoi(1000, 12, true, {
    s: "0L 1, 360S .88, 560L .88, 900S 1",
    dy: "150O 1, 360O -2, 520L -1.9, 720G .4, 860G 0",
    bx: "150O -.2, 360O .5, 520G -.5, 720G 0",
    t1: "150O 6, 330O 20, 480G 9, 620G 16, 790G -4, 930G 0", t2: "150O 8, 360O 24, 500G 10, 640G 18, 810G -6, 940G 0",
    p1: "150O -5, 340O 9, 480G 20, 620G 10, 790G -4, 930G 0", p2: "150O -4, 370O 10, 500G 24, 640G 10, 810G -6, 940G 0",
  }) }, { tron: true }),
  ve: veNguoi(12, true, {
    dau: DAU, dauT: DAUT,
    than: "M17.4347 18.156 15.2227 10.1373C15.0827 9.628 14.6613 9.252 14.14 9.1693 13.5147 9.072 12.796 9.0027 12.0013 9.0027 11.4013 9.0027 10.6813 9.0413 9.876 9.1667 9.3533 9.248 8.92 9.6253 8.78 10.1347L6.568 18.1533C6.4507 18.5773 6.7707 18.9973 7.2107 18.9973H9.3347L9.5667 21.7747C9.624 22.4653 10.2013 22.9973 10.896 22.9973H13.1093C13.8027 22.9973 14.38 22.4653 14.4387 21.7747L14.6707 18.9973H16.7947C17.2347 18.9973 17.5547 18.5773 17.4373 18.1533L17.4347 18.156Z",
    thanT: "M16.0231 9.2277C15.7791 8.3424 15.0364 7.6771 14.1324 7.5371 12.631 7.2997 11.4053 7.2997 9.8947 7.5344 8.98 7.6771 8.2307 8.3397 7.9867 9.2264L5.6017 17.8883C5.463 18.3936 5.5644 18.9229 5.8817 19.3416 6.2004 19.7589 6.683 19.9989 7.2084 19.9989H8.4137L8.5684 21.8603C8.6697 23.0603 9.691 23.9989 10.8937 23.9989H13.107C14.3111 23.9989 15.3324 23.0589 15.4324 21.8603L15.5871 19.9989H16.7911C17.3164 19.9989 17.7991 19.7589 18.1177 19.3416 18.4351 18.9243 18.5377 18.3949 18.3977 17.8896L16.0231 9.2277Z",
  }),
};
