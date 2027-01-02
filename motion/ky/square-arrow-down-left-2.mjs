import { spec, net, mang, mo, khoet, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { doc } from "../ky-td/_td.mjs";
import { gomNac } from "./reuse.mjs";
import { netNac } from "./redo-2.mjs";
// ===== Dùng chung cho square-arrow-down-left-2, square-arrow-down-right-2 (và up-*-2): mũi tên và khung là một sợi liền, vẽ cả sợi lẫn ngạnh trong cùng một nấc nên không hở khớp, nét luôn dày 2. =====
//   const B = dayLien(DUR, mốc, root); export default { spec: B.spec, ve: veDay(B.nac, xoay, TO) }
// Mọi toạ độ viết cho hướng xuống trái; xoay: số lần quay 90 độ ngược kim đồng hồ (1 là xuống phải, 2 là lên phải, 3 là lên trái).
/** Mốc (mặc định 0). mui: đỉnh mũi vươn theo hướng chỉ (mỗi trục); dau: đầu sợi tự do rút lui dọc khung (âm là mọc dài thêm); vong: khúc uốn ở góc phồng ra ngoài (mỗi trục); gat: mũi tên gật quanh khúc uốn (độ, dương theo kim đồng hồ); vay: đầu sợi tự do vểnh ra ngoài khung. */
const TEN = ["mui", "dau", "vong", "gat", "vay"], RAD = Math.PI / 180, K = Math.SQRT1_2, R = 2.6667, A0 = 3.6667, A1 = 20.3333;
const lun = ([, dau, vong, , vay]) => (vong > 0.02 ? -vong * 0.9 : vay > 0.02 ? -0.35 * vay : Math.max(0, Math.min(4.2, dau * 0.36)));
export const dayLien = (dur, moc, root, sai = 0.42, yen = 0.14) => {
  for (const k in moc) if (!TEN.includes(k)) throw Error(`không có mốc "${k}"`);
  const F = TEN.map((k) => (moc[k] ? doc("tx", moc[k], dur) : () => 0)), C = [1.4, 0.55, 1.1, 0.17, 0.8];
  const Z = gomNac(dur, (t) => F.map((f) => f(t)), TEN.map(() => 0), (p, q) => Math.max(...p.map((x, i) => C[i] * Math.abs(x - q[i]))), "n", sai, yen);
  // Hai mảng nhạt chỉ đổi theo một số (góc lún hay phồng) nên có bộ nấc riêng "k", ít hình hơn hẳn.
  const Y = gomNac(dur, (t) => [lun(F.map((f) => f(t)))], [0], (p, q) => 0.9 * Math.abs(p[0] - q[0]), "k", 0.3, 0.12);
  return { nac: [Z.nac, Y.nac], spec: spec(dur, { ...(root ? { root } : {}), ...Z.parts, ...Y.parts }, { tron: true }) };
};
const s2 = (V) => V.map((x) => `${+x.toFixed(2)}`.replace(/^(-?)0\./, "$1.").replace(/^-0$/, "0")).reduce((p, x) => p + (p && x[0] !== "-" ? " " : "") + x, "");
/** Bút vẽ: nhận điểm theo hướng xuống trái, quay rồi viết bước tương đối. */
const but = (xoay, le = 2) => { let q, o = ""; const X = (p) => { let [x, y] = p; for (let i = 0; i < xoay; i++) [x, y] = [y, 24 - x]; return [+x.toFixed(le), +y.toFixed(le)]; }; const b = (c, ...D) => { const P = D.map(X); o += c === "M" ? `M${s2(P[0])}` : c + s2(P.flatMap(([x, y]) => [x - q[0], y - q[1]])); q = P.at(-1); return b; }; b.xong = (z = "") => o + z; return b; };
const th = (p, v, k) => [p[0] + v[0] * k, p[1] + v[1] * k];
/** Thân và ngạnh: thân cong nhẹ từ gốc G tới đuôi chóp; u0 là hướng ở gốc, u1 là hướng ở chóp. */
const than = (G, dai, mui, gat) => {
  const h = (g) => { const a = (135 + g) * RAD; return [Math.cos(a), Math.sin(a)]; }, l = dai + mui / K, u0 = h(0.5 * gat), D = th(G, h(gat), l), C = th(G, u0, l / 2), e = Math.hypot(D[0] - C[0], D[1] - C[1]), u1 = [(D[0] - C[0]) / e, (D[1] - C[1]) / e];
  const c = ([x, y], i) => [x * K - i * y * K, i * x * K + y * K].map((v) => -v), H = th(D, u1, 0.4714);
  return { u0, C, D, H, canh: [1, -1].map((i) => th(H, c(u1, i), 6)) };
};
const veNganh = (b, { H, canh }) => b("M", canh[0])("l", H)("l", canh[1]);
/** Nét sợi từ chóp mũi qua khúc uốn, quanh khung, tới đầu tự do. */
const soi = (b, [mui, dau, vong, gat, vay]) => {
  const G = [16.9187 + 0.7 * vong, 7.0813 - 0.7 * vong], T = than(G, 10.7277, mui + 0.7 * vong, gat), E = [A1 + 0.5 * vong, 8.496 - 0.1 * vong], g = 1.26 + 0.5 * vong, a = [A0, A0 + R], H0 = 1.4728;
  b("M", T.D)("q", T.C, G)("c", th(G, T.u0, -g / K), [E[0], E[1] - 1.783 - 0.6 * vong], E);
  if (Math.abs(vong) > 0.02) b("c", [E[0], E[1] + 2.5], [A1, A1 - R - 3], [A1, A1 - R]); else b("l", [A1, A1 - R]);
  b("c", [A1, A1 - R + H0], [A1 - R + H0, A1], [A1 - R, A1])("l", [A0 + R, A1])("c", [A0 + R - H0, A1], [A0, A1 - R + H0], [A0, A1 - R]);
  const con = 15 - dau - (A0 + R), cung = (R * Math.PI) / 2;
  if (con >= 0) {
    b("l", a)("c", [A0, A0 + R - H0], [A0 + R - H0, A0], [A0 + R, A0]);
    if (con > 0.01) { if (vay > 0.02) b("c", [A0 + R + con * 0.4, A0], [A0 + R + con * 0.8, A0 - vay * 0.35], [A0 + R + con * 0.95, A0 - vay]); else b("l", [15 - dau, A0]); }
  } else if (-con < cung) {
    const f = (cung + con) / R, k = (4 / 3) * Math.tan(f / 4) * R, p = [A0 + R - R * Math.cos(f), A0 + R - R * Math.sin(f)];
    b("l", a)("c", [A0, A0 + R - k], [p[0] - k * Math.sin(f), p[1] + k * Math.cos(f)], p);
  } else b("l", [A0, A0 + R - con - cung]);
  return T;
};
/** Mảng nhạt hoặc mảng kín: ô vuông bo góc, góc trên phải (chỗ khúc uốn) lún vào (v dương) hay phồng ra (v âm). */
const manh = (b, x0, x1, r, v) => {
  const h = r * 0.5523, e = Math.abs(v), k = r * 0.2652, [a, m, p, q] = v >= 0 ? [r + 1.5 * v, (r + 1.5 * v) * 0.2929, 0.2652 * (r + 1.5 * v), 0.2652 * (r + 1.5 * v)] : [r + 4.5 * e, r * 0.2929 - 0.85 * e, k + 3.4 * e, k + 0.5 * e];
  b("M", [x1, x1 - r])("c", [x1, x1 - r + h], [x1 - r + h, x1], [x1 - r, x1])("l", [x0 + r, x1])("c", [x0 + r - h, x1], [x0, x1 - r + h], [x0, x1 - r])("l", [x0, x0 + r])("c", [x0, x0 + r - h], [x0 + r - h, x0], [x0 + r, x0]);
  b("l", [x1 - a, x0])("c", [x1 - a + p, x0], [x1 - m - q * K, x0 + m - q * K], [x1 - m, x0 + m])("c", [x1 - m + q * K, x0 + m + q * K], [x1, x0 + a - p], [x1, x0 + a]);
  return b.xong("Z");
};
/** Thân hộp bản Fill, có miệng rãnh ở góc trên phải; đầu sợi rút đi thì mép nóc lùi theo, miệng rộng ra. */
const thanFill = (b, [mui, dau, vong, gat, vay]) => {
  const G = [16.9187 + 0.7 * vong, 7.0813 - 0.7 * vong], { u0, C, D } = than(G, 10.7277, mui + 0.7 * vong, gat), n = [u0[1], -u0[0]].map((x) => -x), x0 = 2.6667, x1 = 21.3333, r = 3.6667, h = r * 0.5523;
  const d = Math.max(-1.2, Math.min(8, 0.8 * dau)), lui = 0.45 * d, P1 = th(th(G, u0, -0.4142 + lui), n, 1), Q1 = th(th(G, u0, -0.4142), n, -1), P2 = [15.0907 - d + 0.4 * vong, x0 - 0.8 * vong - 0.45 * vay], Q2 = [x1 + 0.8 * vong, 8.9093 - 0.4 * vong], t = 1.7813;
  b("M", [x0 + r, x1])("l", [x1 - r, x1])("c", [x1 - r + h, x1], [x1, x1 - r + h], [x1, x1 - r])("c", [x1, x1 - r - 3], [Q2[0], Q2[1] + 2.5], Q2)("c", [Q2[0], Q2[1] - t], th(Q1, u0, -t), Q1);
  b("l", P1)("c", th(P1, u0, -t - 0.28 * Math.max(0, d)), [P2[0] + t + 0.2 * Math.max(0, d), P2[1]], P2);
  const m = (P2[0] - x0 - r) / 3; b("c", [P2[0] - m, P2[1]], [x0 + r + m, x0], [x0 + r, x0])("c", [x0 + r - h, x0], [x0, x0 + r - h], [x0, x0 + r])("l", [x0, x1 - r])("c", [x0, x1 - r + h], [x0 + r - h, x1], [x0 + r, x1]);
  return [b.xong("Z"), G, u0, C, D];
};
/** TO: { day, nganh, fill, nen, khoi, ten }: đường gốc lúc nghỉ: nét sợi, ngạnh (Outline), cả hình Fill, nền Outline Duo, mảng và mũi tên Fill Duo. */
export const veDay = ([nac, nacK], xoay, TO) => {
  const B = (le) => but(xoay, le);
  const day = (v) => { const b = B(1); soi(b, v); return b.xong(); }, nganh = (v) => { const b = B(); veNganh(b, soi(B(), v)); return b.xong(); };
  const lo = (v) => { const b = B(), [, G, u0, C, D] = thanFill(B(), v), T = than(G, 10.7277, v[0] + 0.7 * v[2], v[3]); b("M", th(G, u0, -4))("l", G)("q", C, D); veNganh(b, T); return b.xong(); };
  const duo = (v) => { const b = B(), e = 0.4 * v[2] - Math.max(0, Math.min(1.7, 0.145 * v[1])), G = [17.6667 + e, 6.3333 - e], T = than(G, 11.7853, v[0] + e, v[3]); b("M", G)("q", T.C, T.D); veNganh(b, T); return b.xong(); };
  const lop = (op, goc, f) => `<g data-lop="" data-color="color-2" style="fill:var(--hi-c2,currentColor)" opacity="${op}"><path data-part="ky" d="${goc}"/>${nacK.map(([v], i) => `<path data-part="k${i}" d="${f(v)}" ${AN}/>`).join("")}</g>`;
  return {
    outline: net("ny", TO.day) + net("ny", TO.nganh, 2) + netNac(nac, "n", day) + netNac(nac, "n", nganh, 2),
    "outline-duo": lop(".3", TO.nen, (v) => manh(B(1), 4, 20, 2.6122, Math.min(2.6, v))) + net("ny", TO.day) + net("ny", TO.nganh) + netNac(nac, "n", (v) => day(v) + nganh(v)),
    fill: mang("ny", TO.fill) + khoet(netDen("x", "", 2).replace(/^<path /, '<g data-lop="" ').replace(/ ?data-part="x"/, "").replace(/ d="".*$/, ">") + nac.map((v, i) => `<path data-part="n${i}" d="${lo(v)}" ${AN}/>`).join("") + "</g>", `<g data-lop="" fill="currentColor">${nac.map((v, i) => `<path data-part="n${i}" d="${thanFill(B(), v)[0]}" ${AN}/>`).join("")}</g>`),
    "fill-duo": lop(".4", TO.khoi, (v) => manh(B(1), 2.6667, 21.3333, 3.6667, v)) + mang("ny", TO.ten) + netNac(nac, "n", duo),
  };
};
export const NEN = "M20 17.3877V6.6122C20 5.1695 18.8304 4 17.3877 4L6.6122 4C5.1695 4 4 5.1695 4 6.6122V17.3877C4 18.8304 5.1695 20 6.6122 20H17.3877C18.8304 20 20 18.8304 20 17.3877Z", KHOI = "M17.6668 2.6667H6.3335C4.3084 2.6667 2.6668 4.3083 2.6668 6.3333V17.6667C2.6668 19.6917 4.3084 21.3333 6.3335 21.3333H17.6668C19.6919 21.3333 21.3335 19.6917 21.3335 17.6667V6.3333C21.3335 4.3083 19.6919 2.6667 17.6668 2.6667Z";
export const TO = {
  day: "m9.3333 14.6667 7.5853-7.5853c1.26-1.26 3.4147-.368 3.4147 1.4147v9.172c0 1.4733-1.1933 2.6667-2.6667 2.6667H6.3333c-1.4733 0-2.6667-1.1933-2.6667-2.6667V6.3333c0-1.4733 1.1933-2.6667 2.6667-2.6667h8.6667", nganh: "M15 15 9 15 9 9",
  fill: "M6.3333 21.3333H17.6667c2.0253 0 3.6667-1.6413 3.6667-3.6667V8.9093c0-1.7813-2.1547-2.6747-3.4147-1.4147l-6.5053 6.5053h3.5853c.552 0 1 .448 1 1s-.448 1-1 1H9c-.552 0-1-.448-1-1V9c0-.552.448-1 1-1s1 .448 1 1v3.5853s6.5053-6.5053 6.5053-6.5053c1.26-1.26.368-3.4147-1.4147-3.4147H6.3333c-2.0253 0-3.6667 1.6413-3.6667 3.6667V17.6667c0 2.0253 1.6413 3.6667 3.6667 3.6667Z",
  nen: NEN, khoi: KHOI,
  ten: "M18.3739 5.6263C17.9832 5.2357 17.3504 5.2357 16.9599 5.6263L10.0003 12.586V8.9999C10.0003 8.4477 9.5524 7.9999 9.0003 7.9999 8.4481 7.9999 8.0003 8.4477 8.0003 8.9999V14.9999C8.0003 15.552 8.4481 15.9999 9.0003 15.9999H15.0003C15.5524 15.9999 16.0003 15.552 16.0003 14.9999 16.0003 14.4477 15.5524 13.9999 15.0003 13.9999H11.4143L18.3739 7.0402C18.7645 6.6496 18.7645 6.0169 18.3739 5.6263Z",
};
const DUR = 950;
const B = dayLien(DUR, {
  mui: "150S -1.7, 183.333L -1.7, 350F 2.1, 533.333L 2.1, 716.667S -.4, 850S 0", dau: "150S -1.3, 183.333L -1.3, 383.333F 13, 533.333L 13, 733.333S -1, 866.667S 0", vong: "150S .9, 183.333L .9, 316.667F 0, 716.667L 0",
}, { o: "12 12", tx: "150S 1, 183.333L 1, 350F -1.2, 533.333L -1.2, 716.667S .3, 866.667S 0", ty: "150S -1, 183.333L -1, 350F 1.2, 533.333L 1.2, 716.667S -.3, 866.667S 0" });
export default {
  y: "Mũi tên và khung là một sợi dây: mũi nhích lùi làm dây chùng phồng ra ở góc, rồi rút mạnh sâu vào góc dưới trái, lôi đầu dây ở nóc tuột chạy hết cạnh trên quanh góc khung, buông ra thì dây trườn trở lại khép nóc",
  spec: B.spec, ve: veDay(B.nac, 0, TO),
};
