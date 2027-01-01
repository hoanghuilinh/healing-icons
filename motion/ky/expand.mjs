import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { khung } from "./file.mjs";
import { yenDong } from "./chats.mjs";
import { doc, tach } from "../ky-td/_td.mjs";
import { nhe } from "./download-2.mjs";
// ===== Dùng chung: khung bốn góc là tấm bạt (expand*, dành cho cả full-screen*) =====
// Khác `gocRoi` của focus.mjs (góc cứng, đi thẳng): ở đây bốn góc nối nhau bằng mép vải tưởng tượng. Dời một góc thì chân của hai góc bên cạnh quay theo mép, góc nhọn lại hay bẹt ra thật,
// cung bo đổi góc quét nên luôn liền hướng với hai chân, nét luôn dày 2. Nền Outline Duo là đúng tấm bạt đó nên luôn chạy sát nét.
//   HÌNH  BAT = { x1, x2, y1, y2: đường giữa nét; bo; chan: chân thẳng dài bao nhiêu; ten: những góc là mũi tên (đỉnh nhọn, có thân chỉ vào tâm); canh, than: dài cánh, dài thân theo mỗi trục; nen: nền lùi vào so với đường giữa nét; bon: bán kính góc nền }.
//   GÓC   0 trên trái, 1 trên phải, 2 dưới phải, 3 dưới trái.
//   DÙNG  spec(DUR, nhe(bat(DUR, goc, H, duoi)), { tron: true }), ve: veBat(H)
//         goc: [f0, f1, f2, f3], mỗi f(t) trả [dx, dy] là quãng dời của góc đó; viết bằng mốc thì dùng tuMoc(DUR, [{ ra, x, y }, ...]) (ra: dương là văng xa tâm, mỗi trục; x, y: dời thêm).
//         duoi: { 1: f, 3: f } quãng dời của đuôi thân mũi tên; không ghi thì đuôi đi theo góc. xoay(goc, H, g): quay cả tấm quanh tâm theo góc g(t) độ.
export const BAT = { x1: 3.6667, x2: 20.3333, y1: 3.6667, y2: 20.3333, bo: 2.6667, chan: 2.6667, ten: [], canh: 5.6667, than: 5.6667, nen: 0.3333, bon: 2.6667 };
const RAD = Math.PI / 180, QUET = 140, KEO = 12, DAU = [[-1, -1], [1, -1], [1, 1], [-1, 1]], so = (n) => +n.toFixed(4), G4 = [0, 1, 2, 3];
const huong = (g) => [Math.cos(g * RAD), Math.sin(g * RAD)], phap = (g) => [Math.sin(g * RAD), -Math.cos(g * RAD)], di = (p, u, l) => [p[0] + u[0] * l, p[1] + u[1] * l], chu = (p) => p.map(so).join(" ");
const tam = (H, i, r, lui = 0) => [DAU[i][0] < 0 ? H.x1 + lui + r : H.x2 - lui - r, DAU[i][1] < 0 ? H.y1 + lui + r : H.y2 - lui - r];
const dinh = (H, i) => tam(H, i, 0), duoiNghi = (H, i) => [dinh(H, i)[0] - DAU[i][0] * H.than, dinh(H, i)[1] - DAU[i][1] * H.than];
const lech = (a, b) => { const d = a - b; return d - 360 * Math.round(d / 360); };
/** Dãy mốc của bốn góc thành bốn hàm dời. */
export const tuMoc = (dur, mocs) => mocs.map((m, i) => { const [r, x, y] = ["ra", "x", "y"].map((k) => (m[k] ? doc("tx", m[k], dur) : () => 0)); return (t) => [DAU[i][0] * r(t) + x(t), DAU[i][1] * r(t) + y(t)]; });
/** Quay cả tấm quanh tâm khung thêm g(t) độ. P0: điểm được dời (mặc định tâm cung bo của góc). */
export const xoay = (goc, H, g, P0 = (i) => tam(H, i, H.bo)) => Object.fromEntries(Object.entries(goc).map(([i, f]) => [i, (t) => { const [a, b] = P0(+i), [x, y] = f(t), [c, s] = huong(g(t)), ox = (H.x1 + H.x2) / 2, oy = (H.y1 + H.y2) / 2, u = a + x - ox, v = b + y - oy; return [ox + u * c - v * s - a, oy + u * s + v * c - b]; }]));
export const bat = (dur, goc, H = BAT, duoi = {}) => {
  const op = yenDong(dur), DOI = [1, 2, dur - 3, dur - 2], K = (p, f) => khung(dur, chu(p), undefined, f, DOI), B = { yen: { o: "12 12", op: op.yen } };
  const T0 = G4.map((i) => tam(H, i, H.bo)), N0 = G4.map((i) => tam(H, i, H.bon, H.nen));
  const canh = (t, i) => { const j = (i + 1) % 4, [a, b] = [goc[i](t), goc[j](t)], x = T0[j][0] + b[0] - T0[i][0] - a[0], y = T0[j][1] + b[1] - T0[i][1] - a[1]; return 90 * i + lech(Math.atan2(y, x) / RAD, 90 * i); };
  G4.forEach((i) => {
    const vao = (t) => canh(t, (i + 3) % 4), vao0 = 90 * ((i + 3) % 4), ra0 = 90 * i, C = (t) => { const [x, y] = goc[i](t); return [T0[i][0] + x, T0[i][1] + y]; };
    const V = (t) => ra0 - 90 + lech(vao(t), vao0), R = (t) => canh(t, i), DO = (f, p0, r) => (t) => { const p = f(t); return { tx: p[0] - p0[0], ty: p[1] - p0[1], ...(r ? { r: r(t) } : {}) }; };
    if (H.ten.includes(i)) {
      const D0 = dinh(H, i), E0 = duoiNghi(H, i), l0 = H.than * Math.SQRT2, D = (t) => { const a = phap(V(t)), b = phap(R(t)), k = H.bo / (1 + a[0] * b[0] + a[1] * b[1]); return di(C(t), [a[0] + b[0], a[1] + b[1]], k); }, E = (t) => { const [x, y] = (duoi[i] ?? goc[i])(t); return [E0[0] + x, E0[1] + y]; };
      B["v" + i] = K(D0, DO(D, D0, (t) => V(t) - ra0 + 90)); B["r" + i] = K(D0, DO(D, D0, (t) => R(t) - ra0));
      const g0 = Math.atan2(E0[1] - D0[1], E0[0] - D0[0]) / RAD;
      B["t" + i] = { ...K(D0, (t) => { const d = D(t), e = E(t), x = e[0] - d[0], y = e[1] - d[1]; return { tx: d[0] - D0[0], ty: d[1] - D0[1], r: lech(Math.atan2(y, x) / RAD, g0), d: (1 - Math.hypot(x, y) / (l0 + KEO)) / 1.01 }; }), op: op.dong };
    } else {
      const A = (t) => di(di(C(t), phap(V(t)), H.bo), huong(V(t)), -H.chan), A0 = A(0), F = (t) => di(C(t), phap(R(t)), H.bo), F0 = F(0), dai = H.chan + QUET * RAD * H.bo;
      B["v" + i] = { ...K(A0, (t) => ({ ...DO(A, A0, (s) => V(s) - ra0 + 90)(t), d: (1 - (H.chan + (R(t) - V(t)) * RAD * H.bo) / dai) / 1.01 })), op: op.dong };
      B["r" + i] = K(F0, DO(F, F0, (t) => R(t) - ra0));
    }
    const j = (i + 1) % 4, l0 = Math.hypot(N0[j][0] - N0[i][0], N0[j][1] - N0[i][1]);
    if (H.ten.includes(i)) B["n" + i] = K(N0[i], DO((t) => goc[i](t), [0, 0])); // góc bo thì đĩa nền đi cứng theo chân "r"
    B["m" + i] = K(N0[i], (t) => { const [a, b] = [goc[i](t), goc[j](t)], x = N0[j][0] + b[0] - N0[i][0] - a[0], y = N0[j][1] + b[1] - N0[i][1] - a[1]; return { tx: a[0], ty: a[1], r: lech(Math.atan2(y, x) / RAD, ra0), [i % 2 ? "sy" : "sx"]: Math.hypot(x, y) / l0 }; });
  });
  // Miếng giữa: hình bình hành gần đúng nhất của tấm, bốn dải mép phủ phần chênh.
  const [W, CAO] = [N0[1][0] - N0[0][0], N0[3][1] - N0[0][1]];
  B.ruot = K([(H.x1 + H.x2) / 2, (H.y1 + H.y2) / 2], (t) => { const s = G4.map((i) => goc[i](t)), tb = (k) => s.reduce((a, p) => a + p[k], 0) / 4, nua = (k, a, b, c, d) => (s[a][k] - s[b][k] + s[c][k] - s[d][k]) / 2; return { tx: tb(0), ty: tb(1), ...tach(1 + nua(0, 1, 0, 2, 3) / W, nua(1, 1, 0, 2, 3) / W, nua(0, 3, 0, 2, 1) / CAO, 1 + nua(1, 3, 0, 2, 1) / CAO) }; });
  return B;
};
/** Nét của các góc, màu c. */
export const veGoc4 = (c, H = BAT, gocs = G4) => gocs.map((i) => {
  const D = dinh(H, i), h = huong(90 * i), v = huong(90 * i - 90); // h: chiều mép ra khỏi góc, v: chiều mép đi vào góc
  if (H.ten.includes(i)) { const E = duoiNghi(H, i), u = [-DAU[i][0], -DAU[i][1]]; return net("v" + i, `M${chu(D)}L${chu(di(D, v, -H.canh))}`, c) + net("r" + i, `M${chu(D)}L${chu(di(D, h, H.canh))}`, c) + net("yen", `M${chu(D)}L${chu(E)}`, c) + net("t" + i, `M${chu(D)}L${chu(di(E, u, KEO / Math.SQRT2))}`, c, AN); }
  const a = di(D, v, -H.bo), b = di(D, h, H.bo), a1 = di(a, v, -H.chan), C = tam(H, i, H.bo), k = H.bo * 0.5525;
  const cung = Array.from({ length: QUET / 10 }, (_, j) => `A${H.bo} ${H.bo} 0 0 1 ${chu(di(C, phap(90 * i - 90 + 10 * (j + 1)), H.bo))}`).join("");
  return net("yen", `M${chu(a1)}L${chu(a)}C${chu(di(a, v, k))} ${chu(di(b, h, -k))} ${chu(b)}`, c) + net("v" + i, `M${chu(a1)}L${chu(a)}${cung}`, c, AN) + net("r" + i, `M${chu(b)}L${chu(di(b, h, H.chan))}`, c);
}).join("");
/** Tấm bạt (nền Outline Duo): bốn đĩa ở góc, bốn dải hình thang theo mép (vát để không thò qua mép bên khi tấm méo thành hình thoi), một miếng giữa. */
export const veTamBat = (H = BAT, c = 2) => {
  const N = G4.map((i) => tam(H, i, H.bon, H.nen)), r = H.bon;
  return G4.map((i) => { const [x, y] = N[i], h = huong(90 * i), n = phap(90 * i), q = N[(i + 1) % 4], a = di(N[i], n, r), b = di(q, n, r), w = -6.2; return mang("m" + i, `M${chu(a)}L${chu(b)}L${chu(di(di(q, n, w), h, -3))}L${chu(di(di(N[i], n, w), h, 3))}Z`, c) + mang((H.ten.includes(i) ? "n" : "r") + i, `M${so(x - r)} ${so(y)}a${r} ${r} 0 1 1 ${2 * r} 0a${r} ${r} 0 1 1-${2 * r} 0z`, c); }).join("") + mang("ruot", `M${chu(N[0])}L${chu(N[1])}L${chu(N[2])}L${chu(N[3])}Z`, c);
};
/** Bốn style. hai: các góc mang màu 2 ở Outline và Fill; mo2: các góc mờ ở Fill Duo. */
export const veBat = (H = BAT, hai = [1, 3], mo2 = hai) => {
  const kia = (g) => G4.filter((i) => !g.includes(i)), v = veGoc4(1, H, kia(hai)) + veGoc4(2, H, hai);
  return { outline: v, "outline-duo": mo(0.3, veTamBat(H)) + veGoc4(1, H), fill: v, "fill-duo": mo(0.4, veGoc4(2, H, mo2)) + veGoc4(1, H, kia(mo2)) };
};
// ===== expand =====
/** Bốn người giật bạt lần lượt. lui: bạt chùng; giat: quãng giật; cang: quãng lúc cả bốn cùng căng; keo: người chưa giật bị lôi theo bao nhiêu; quay: dãy mốc xoay cả tấm. */
export const keoBat = (dur, { dau, buoc, lui, giat, cang, keo, het, sau, quay }) => {
  const nhip = 95, goc = tuMoc(dur, G4.map((i) => {
    const t0 = dau + i * buoc, tc = dau + 3 * buoc + nhip, cuoi = `${tc + 50}L ${cang}, ${het[0]}G ${sau}, ${het[1]}G 0`;
    const ra = `${dau - 20}S ${-lui}, ${t0}L ${-lui}, ${t0 + nhip}O ${i < 3 ? giat : cang}, ` + (i < 3 ? `${tc - 75}L ${giat}, ${tc}O ${cang}, ` : "") + cuoi;
    const loi = (k) => { if (!i) return undefined; const m = [`${dau}L 0`]; for (let j = 0; j < i; j++) m.push(`${dau + j * buoc + nhip - 10}O ${so(keo * DAU[j][k])}`); m.push(`${t0 + nhip}O 0`); return m.join(", "); };
    return { ra, x: loi(0), y: loi(1) };
  }));
  return spec(dur, nhe(bat(dur, quay ? xoay(goc, BAT, doc("tx", quay, dur)) : goc)), { tron: true });
};
export default {
  y: "Bốn người căng bạt: tấm bạt chùng vào giữa, góc trên trái giật mạnh ra, rồi lần lượt từng góc giật theo vòng, góc nào giật thì lôi các góc chưa giật ngả theo, góc cuối vừa tới nơi thì cả bốn cùng kéo căng phắt, rồi nới tay",
  spec: keoBat(900, { dau: 150, buoc: 92, lui: 1.5, giat: 1.5, cang: 2.35, keo: 0.75, het: [710, 860], sau: -0.45 }),
  ve: veBat(),
};
