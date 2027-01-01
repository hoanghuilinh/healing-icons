import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { khung } from "./file.mjs";
import { yenDong } from "./chats.mjs";
import { doc } from "../ky-td/_td.mjs";
import { veDay, dayNoi } from "./connected-dots.mjs";
import { gon } from "./circle-open-arrow-down-left.mjs";
// ===== Dùng chung cho dollar-value-down và dollar-value-up: đồng tiền có dấu đô nằm trên đường gấp khúc có mũi =====
//   const H = hinhGia({ goc: [đuôi, góc gập 1, góc gập 2, mũi] (toạ độ góc nhọn, chưa bo), canh: [hai đầu ngạnh], ho: [đầu viền trái, đầu viền phải] (toạ độ lúc nghỉ) });
//   spec: spec(dur, giaTien(dur, H, moc), { tron: true });   ve: veGia(H, { vien, day, mui, dayT, muiT }) (các path gốc, xem cuối file)
// moc (thiếu thì đứng yên, mọi số là quãng dời so với lúc nghỉ):
//   x0 y0, x1 y1, x2 y2, x3 y3: bốn góc của đường gấp khúc; nga: đầu mũi ngả thêm (độ); đầu mũi tự xoay theo phân nửa độ đổi hướng của đoạn cuối;
//   lan: tâm đồng tiền dời ngang, độ cao tự tính để đồng tiền luôn tì lên đường; nay: nhấc khỏi đường (dương là lên); xoay: dấu đô quay (độ).
// Viền đồng tiền là hai cung mọc từ đỉnh, đầu cung tự rút để giữ nguyên khe với đường gấp khúc như lúc nghỉ. Nét luôn dày 2.
const C = [12, 10.3333], R = 8, DO = 180 / Math.PI, BO = 0.776, so = (n) => +n.toFixed(4);
const tru = (a, b) => [a[0] - b[0], a[1] - b[1]], dai = (a) => Math.hypot(a[0], a[1]), toi = (a, b, l) => { const d = tru(b, a), k = l / dai(d); return [a[0] + d[0] * k, a[1] + d[1] * k]; };
const toiDoan = (p, a, b) => { const d = tru(b, a), k = Math.max(0, Math.min(1, ((p[0] - a[0]) * d[0] + (p[1] - a[1]) * d[1]) / (d[0] ** 2 + d[1] ** 2))); return Math.hypot(p[0] - a[0] - d[0] * k, p[1] - a[1] - d[1] * k); };
const toiGap = (p, G) => Math.min(...G.slice(1).map((b, i) => toiDoan(p, G[i], b)));
const huong = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]) * DO;
/** Điểm trên viền, a là độ tính từ đỉnh, dương là sang phải. */
const vienTai = (c, a) => [c[0] + R * Math.sin(a / DO), c[1] - R * Math.cos(a / DO)];
/** Chỗ nối bo tròn ở góc b: [đầu cung, giữa cung, cuối cung]. */
const bo = (a, b, c) => { const p = toi(b, a, BO), q = toi(b, c, BO), m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; return [p, [m[0] + 0.46 * (b[0] - m[0]), m[1] + 0.46 * (b[1] - m[1])], q]; };
const cacDiem = (G) => { const [a, m, b] = bo(G[0], G[1], G[2]), [c, n, d] = bo(G[1], G[2], G[3]); return [G[0], a, m, b, c, n, d, G[3]]; };
/** Bớt chữ số thừa cho nhẹ dữ liệu. */
export const nhe = (bp) => Object.fromEntries(Object.entries(bp).map(([n, b]) => [n, Object.fromEntries(Object.entries(b).map(([k, v]) => [k, /^(t|r)/.test(k) ? v.replace(/(-?\d+\.\d+)(?=,|$)/g, (x) => String(+(+x).toFixed(3))) : v]))]));
export const hinhGia = ({ goc, canh, ho }) => {
  const g = ho.map(([x, y]) => Math.atan2(x - C[0], C[1] - y) * DO), D = cacDiem(goc);
  return { goc, canh, g, D, khe: g.map((a) => toiGap(vienTai(C, a), D)), ti: toiGap(C, D), huong: huong(goc[2], goc[3]) };
};
const DOAN = [["l1", 0], ["n1", 1, 1], ["n2", 2, 1], ["l2", 3], ["n3", 4, 1], ["n4", 5, 1], ["l3", 6]];
export const giaTien = (dur, H, moc) => {
  const f = (k) => (moc[k] ? doc("tx", moc[k], dur) : () => 0), op = yenDong(dur), DOI = [1, 2, dur - 3, dur - 2], nho = new Map();
  const K = Object.fromEntries(["x0", "y0", "x1", "y1", "x2", "y2", "x3", "y3", "nga", "lan", "nay", "xoay"].map((k) => [k, f(k)]));
  // Dáng lúc t: các điểm của đường, tâm đồng tiền, hai đầu viền.
  const dang = (t) => {
    if (nho.has(t)) return nho.get(t);
    const G = H.goc.map(([x, y], i) => [x + K[`x${i}`](t), y + K[`y${i}`](t)]), D = cacDiem(G), x = C[0] + K.lan(t);
    let lo = -8, hi = 20; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (toiGap([x, m], D) > H.ti) lo = m; else hi = m; }
    const c = [x, lo - K.nay(t)], r = huong(G[2], G[3]) - H.huong, m3 = G[3], w = (r / 2 + K.nga(t)) / DO;
    const N = H.canh.map((e) => { const [p, q] = tru(e, H.goc[3]); return [m3[0] + p * Math.cos(w) - q * Math.sin(w), m3[1] + p * Math.sin(w) + q * Math.cos(w)]; }); // hai đầu ngạnh
    const xa = (p) => Math.min(toiGap(p, D), toiDoan(p, N[0], m3) + 0.3, toiDoan(p, N[1], m3) + 0.3);
    const g = H.g.map((g0, i) => { const h = Math.sign(g0); let a = 30; while (a < 178 && xa(vienTai(c, h * a)) > H.khe[i]) a += 0.5; let l = a - 0.5, u = a; for (let j = 0; j < 14; j++) { const m = (l + u) / 2; if (xa(vienTai(c, h * m)) > H.khe[i]) l = m; else u = m; } return l; });
    const q = { G, D, c, g, r };
    nho.set(t, q); return q;
  };
  const day = Object.fromEntries(DOAN.map(([n, i, cung]) => {
    const a = H.D[i], b = H.D[i + 1];
    if (!cung) return [n, dayNoi(dur, a, b, (t) => dang(t).D[i], (t) => dang(t).D[i + 1])];
    const g0 = huong(a, b);
    return [n, { ...khung(dur, a.map(so).join(" "), undefined, (t) => { const { D } = dang(t); return { tx: D[i][0] - a[0], ty: D[i][1] - a[1], r: huong(D[i], D[i + 1]) - g0 }; }, DOI), op: op.dong }];
  }));
  const tam = (t) => ({ tx: dang(t).c[0] - C[0], ty: dang(t).c[1] - C[1] }), o = `${C[0]} ${C[1]}`;
  const vien = (i) => ({ ...khung(dur, o, undefined, (t) => ({ ...tam(t), d: (1 - dang(t).g[i] / 180) / 1.01 }), DOI), op: op.dong });
  return nhe(gon({
    yen: { o, op: op.yen }, ...day, v1: vien(0), v2: vien(1), nen: khung(dur, o, undefined, tam), do: khung(dur, o, undefined, (t) => ({ ...tam(t), r: K.xoay(t) })),
    mui: { ...khung(dur, H.goc[3].join(" "), undefined, (t) => { const { G, r } = dang(t); return { tx: G[3][0] - H.goc[3][0], ty: G[3][1] - H.goc[3][1], r: r / 2 + K.nga(t) }; }, DOI), op: op.dong },
  }));
};
/** Nửa viền từ đỉnh, chẻ khúc 10 độ để d đo đúng. */
const nuaVien = (h) => `M${vienTai(C, 0).map(so).join(" ")}` + Array.from({ length: 18 }, (_, i) => `A${R} ${R} 0 0 ${h > 0 ? 1 : 0} ${vienTai(C, h * 10 * (i + 1)).map(so).join(" ")}`).join("");
/** Dấu đô nét (ba style đầu) và dấu đô tô của Fill Duo (cao hơn 0,6667). */
export const DO_NET = "m14.4243 7h-3.4849c-.9205 0-1.6667.7461-1.6668 1.6665h0c0 .9207.7461 1.6671 1.6668 1.6671h2.1216c.9203 0 1.6665.746 1.6665 1.6664h0c0 .9205-.7461 1.6667-1.6665 1.6667h-3.4853M12 5.3333V6.6669M12 15.3333V14";
/** g: path gốc trong icons/: vien, day, mui (outline), vienT, doT, dayT (fill: viền, dấu đô, đường gấp khúc), doD, dayD, muiD (fill-duo). */
export const veGia = (H, g) => {
  const dayDong = (c) => DOAN.map(([n, i, cung]) => (cung ? net(n, `M${H.D[i].map(so).join(" ")}L${H.D[i + 1].map(so).join(" ")}`, c, AN) : veDay(n, H.D[i].map(so), H.D[i + 1].map(so), c))).join("") + net("mui", `M${H.canh[0].join(" ")}L${H.goc[3].join(" ")}L${H.canh[1].join(" ")}`, c, AN);
  const vien = net("v1", nuaVien(-1), 1, AN) + net("v2", nuaVien(1), 1, AN), nghi = (c) => net("yen", g.day, c) + net("yen", g.mui, c) + dayDong(c);
  const tron = (y, r) => `M${12 - r} ${y}A${r} ${r} 0 0 1 ${12 + r} ${y}A${r} ${r} 0 0 1 ${12 - r} ${y}Z`;
  return {
    outline: net("yen", g.vien) + vien + net("do", DO_NET) + nghi(2),
    "outline-duo": mang("nen", tron(10.3333, 8), 2, 'opacity=".3"') + net("yen", g.vien) + vien + net("do", DO_NET) + nghi(1),
    fill: mang("yen", g.vienT) + vien + mang("do", g.doT) + mang("yen", g.dayT, 2) + dayDong(2),
    "fill-duo": mang("nen", tron(9.6667, 9), 2, 'opacity=".4"') + mang("do", g.doD) + mang("yen", g.dayD) + mang("yen", g.muiD) + dayDong(1),
  };
};
// ===== dollar-value-down =====
export const H = hinhGia({ goc: [[2.6667, 15.6667], [6.6665, 19.6665], [16.332, 17], [21.6667, 22.3333]], canh: [[21.6667, 17.6667], [17, 22.3333]], ho: [[4.4307, 12.928], [18.9667, 14.2693]] });
const DUR = 940;
export default {
  y: "Đường giá ghìm đỉnh đẩy đồng tiền chững lại phía trái, rồi sập xuống thành một con dốc, đồng tiền lăn nghiêng tuột theo dốc, mũi tên cắm phập ở chân dốc, đường bật gãy khúc lại đẩy đồng tiền lăn về",
  spec: spec(DUR, giaTien(DUR, H, {
    y0: "190S .5, 220L .5, 400F -2.2, 470O -2.5, 540L -2.5, 730S .3, 880G 0", x0: "190S .3, 400F 0",
    y1: "190S .9, 220L .9, 400F -2.9, 470O -3.3, 540L -3.3, 730S .4, 880G 0",
    y2: "190S -1, 220L -1, 400F 2, 470O 2.5, 540L 2.5, 730S -.35, 880G 0", x2: "190S .3, 220L .3, 400F .4, 540L .4, 730S 0",
    y3: "190S -2.4, 220L -2.4, 385F .35, 450O .4, 540L .35, 730S -.3, 880G 0", x3: "190S -.3, 220L -.3, 385F .4, 450L .4, 540L .4, 730S -.1, 880G 0", nga: "220L 0, 400F 5.5, 540L 5.5, 730S 0",
    lan: "190S -1.6, 245L -1.6, 430F 2, 500O 2.65, 550L 2.65, 745S -.5, 900G 0", nay: "130S .1, 300L .1, 420F .2, 560L .2, 730S .1, 880G 0", xoay: "190S -14, 245L -14, 430F 24, 500O 34, 550L 34, 745S -6, 900G 0",
  }), { tron: true }),
  ve: veGia(H, {
    vien: "m4.4307 12.928c-.2787-.8133-.4307-1.6867-.4307-2.5947 0-4.4187 3.5813-8 8-8s8 3.5813 8 8c0 1.4307-.376 2.7747-1.0333 3.936",
    day: "m2.6667 15.6667 3.4507 3.4507c.3387.3387.8347.4707 1.2973.3427l8.1693-2.2533c.4627-.128.9587.0027 1.2973.3427l4.784 4.784", mui: "M21.6667 17.6667V22.3333H17",
    vienT: "m4.7533 13.8747c.5227-.1787.8013-.748.6227-1.2707-.2507-.728-.376-1.492-.376-2.2707 0-3.86 3.14-7 7-7s7 3.14 7 7c0 1.208-.312 2.3987-.904 3.444-.272.48-.1027 1.0907.3773 1.3627.1547.088.324.1293.4907.1293.3493 0 .688-.1827.8707-.508.7613-1.3453 1.164-2.876 1.164-4.428 0-4.9627-4.0373-9-9-9S3 5.3707 3 10.3333c0 1 .1627 1.9813.4827 2.9187.18.5213.74.8027 1.2707.6213v.0013Z",
    doT: "m13.0612 9.3333h-2.1224c-.3672 0-.6667-.2988-.6667-.6667s.2995-.6667.6667-.6667h3.4857c.5521 0 1-.4479 1-1s-.4479-1-1-1h-1.4245v-.6667c0-.5521-.4479-1-1-1s-1 .4479-1 1v.6667h-.0612c-1.47 0-2.6667 1.196-2.6667 2.6667s1.1967 2.6667 2.6667 2.6667h2.1224c.3672 0 .6667.2988.6667.6667s-.2995.6667-.6667.6667h-3.4857c-.5521 0-1 .4479-1 1s.4479 1 1 1h1.4245v.6667c0 .5521.4479 1 1 1s1-.4479 1-1v-.6667h.0612c1.47 0 2.6667-1.196 2.6667-2.6667s-1.1967-2.6667-2.6667-2.6667Z",
    dayT: "m21.6667 16.6667c-.552 0-1 .448-1 1v2.252l-3.0773-3.0773c-.5947-.592-1.468-.8187-2.2707-.5987l-8.1693 2.2533c-.1227.0333-.24 0-.3253-.0853l-3.4507-3.4507c-.3907-.3907-1.024-.3907-1.4147 0s-.3907 1.024 0 1.4147l3.4507 3.452c.5947.5933 1.472.8213 2.2707.5987l8.1693-2.2533c.1213-.0333.2413 0 .3253.0853l3.0773 3.0773h-2.2533c-.552 0-1 .448-1 1s.448 1 1 1h4.6667c.552 0 1-.448 1-1v-4.6667c0-.552-.448-1-1-1l.0013-.0013Z",
    doD: "M13.0612 8.6667H10.9388C10.5716 8.6667 10.2721 8.3679 10.2721 8 10.2721 7.6321 10.5716 7.3333 10.9388 7.3333H14.4245C14.9767 7.3333 15.4245 6.8855 15.4245 6.3333 15.4245 5.7812 14.9767 5.3333 14.4245 5.3333H13V4.6667C13 4.1145 12.5521 3.6667 12 3.6667 11.4479 3.6667 11 4.1145 11 4.6667V5.3333H10.9388C9.4688 5.3333 8.2721 6.5293 8.2721 8 8.2721 9.4707 9.4688 10.6667 10.9388 10.6667H13.0612C13.4284 10.6667 13.7279 10.9655 13.7279 11.3333 13.7279 11.7012 13.4284 12 13.0612 12H9.5755C9.0233 12 8.5755 12.4479 8.5755 13 8.5755 13.5521 9.0233 14 9.5755 14H11V14.6667C11 15.2188 11.4479 15.6667 12 15.6667 12.5521 15.6667 13 15.2188 13 14.6667V14H13.0612C14.5312 14 15.7279 12.804 15.7279 11.3333 15.7279 9.8627 14.5312 8.6667 13.0612 8.6667Z", dayD: "M21.332 23C21.0755 23 20.8203 22.9024 20.6249 22.7071L16.1744 18.2565C16.0884 18.1712 15.9687 18.1393 15.8501 18.1705L7.6796 20.4244C6.8723 20.6464 6.0012 20.4165 5.4101 19.8241L1.9596 16.3736C1.5689 15.9829 1.5689 15.3501 1.9596 14.9596 2.3503 14.5691 2.9831 14.5689 3.3736 14.9596L6.8241 18.4101C6.9088 18.4948 7.0337 18.5319 7.1484 18.4961L15.3189 16.2423C16.1288 16.0209 16.9973 16.2495 17.5897 16.8439L22.0389 21.2931C22.4296 21.6837 22.4296 22.3165 22.0389 22.7071 21.8436 22.9024 21.5885 23 21.332 23Z", muiD: "M21.6667 23.3333H17C16.4479 23.3333 16 22.8855 16 22.3333 16 21.7812 16.4479 21.3333 17 21.3333H20.6667V17.6667C20.6667 17.1145 21.1145 16.6667 21.6667 16.6667 22.2188 16.6667 22.6667 17.1145 22.6667 17.6667V22.3333C22.6667 22.8855 22.2188 23.3333 21.6667 23.3333Z",
  }),
};
