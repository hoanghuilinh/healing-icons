import { spec, net, mo, AN } from "./_dung.mjs";
import { nhe } from "./download-2.mjs";
import { khung } from "./file.mjs";
import { dangNe } from "./merge.mjs";
import { doc } from "../ky-td/_td.mjs";
// ===== Dùng chung cho obj-size-increase-x, -y và obj-size-reduce, -x, -y: khối dẻo đổi cỡ THẬT bằng toạ độ, mũi tên luôn giữ khe với khối =====
// Mỗi dáng của khối là một đường liền (cạnh cong nối liền hướng với góc bo), thay nhau theo khung hình (`dangNe`), nét luôn dày 2.
// Dáng q = [w, t, b, h, k, m], đều là phần THÊM so với lúc nghỉ, dương là ra ngoài: w hai hông, t mép trên, b mép dưới, h bụng hai hông phồng (âm là thắt eo), k mặt trên vồng, m mặt dưới vồng.
const s = (n) => `${+n.toFixed(2) + 0}`.replace(/^(-?)0\./, "$1."), RAD = Math.PI / 180, L = 4.2426;
const P = (x, y, r, a) => [x + r * Math.cos(a * RAD), y + r * Math.sin(a * RAD)];
/** Bốn cạnh (đầu, điểm uốn, cuối) theo chiều kim đồng hồ, từ cạnh trên. Góc bo to dần theo độ vồng của hai cạnh kề nó, để khối phồng ra tròn trịa chứ không thành hình sáu cạnh. */
const canhO = (W, H, [w, t, b, h, k, m], no) => {
  const A = W + w, y1 = 12 - H - t, y2 = 12 + H + b, r0 = 1.3333 * Math.max(0.55, Math.min(1.6, Math.min(A, (y2 - y1) / 2) / 3)), [r, q] = [k, m].map((v) => Math.min(r0 + 0.9 * (Math.max(0, v) + Math.max(0, h)), Math.max(r0, Math.min(A * 0.6, (y2 - y1) * 0.42))));
  const goc = [[12 - A + r, y1 + r], [12 + A - r, y1 + r], [12 + A - q, y2 - q], [12 - A + q, y2 - q]], B = [r, r, q, q].map((v) => v + no);
  const E = [k, h, m, h].map((v, i) => { const j = (i + 1) % 4, p = Math.atan((4 * v) / Math.hypot(goc[j][0] - goc[i][0], goc[j][1] - goc[i][1])) / RAD, n = i * 90 - 90, x = P(...goc[i], B[i], n - p), y = P(...goc[j], B[j], n + p), [ux, uy] = P(0, 0, 1, n - p + 90), [vx, vy] = P(0, 0, 1, n + p + 90), z = Math.abs(p) < 0.3 ? 0 : ((y[0] - x[0]) * vy - (y[1] - x[1]) * vx) / (ux * vy - uy * vx); return [x, z ? [x[0] + ux * z, x[1] + uy * z] : x, y, p]; });
  return { E, B };
};
const duongO = (W, H, no) => (q) => {
  const { E, B } = canhO(W, H, q, no); let [x, y] = E[0][0].map((v) => +v.toFixed(2)), d = `M${s(x)} ${s(y)}`;
  const den = (...p) => { const o = p.flatMap(([u, v]) => [s(u - x), s(v - y)]); [x, y] = [x + +o.at(-2), y + +o.at(-1)]; return o.join(" ").replace(/ -/g, "-"); };
  E.forEach(([, c, e, p], i) => { d += Math.abs(p) < 0.3 ? `l${den(e)}` : `q${den(c, e)}`; const R = s(B[(i + 1) % 4]); d += `a${R} ${R} 0 0 1 ${den(E[(i + 1) % 4][0])}`; });
  return d + "Z";
};
const diemO = (W, H, q) => canhO(W, H, q, 0).E.flatMap(([a, c, b]) => Array.from({ length: 17 }, (_, i) => { const u = i / 16; return [0, 1].map((j) => (1 - u) ** 2 * a[j] + 2 * u * (1 - u) * c[j] + u * u * b[j]); }));
// Mũi: 0 trên, 1 phải, 2 dưới, 3 trái. chieu 1: chỉ vào khối (chóp cách tâm 7), -1: chỉ ra ngoài (chóp cách tâm 10).
const HUONG = [[0, -1], [1, 0], [0, 1], [-1, 0]], XA = (chieu) => (chieu > 0 ? 7 : 10);
const diemMui = (i, c, r, x) => { const [a, b] = HUONG[i], X = 12 + a * (XA(c) + r), Y = 12 + b * (XA(c) + r), g = (45 + x) * RAD; return [1, -1].flatMap((h) => Array.from({ length: 9 }, (_, j) => { const l = (L * j) / 8, u = c * l * Math.cos(g), v = h * l * Math.sin(g); return [X + a * u - b * v, Y + b * u + a * v]; })); };
/** Khe mép tới mép giữa mũi và khối; âm khi mũi đã vào trong khối. */
const khe = (D, M) => { let m = 99; for (const [x, y] of M) { let trong = false; for (let i = 0, j = D.length - 1; i < D.length; j = i++) { const [a, b] = D[j], [c, d] = D[i], e = c - a, f = d - b, n = e * e + f * f, u = n ? Math.max(0, Math.min(1, ((x - a) * e + (y - b) * f) / n)) : 0; m = Math.min(m, Math.hypot(a + e * u - x, b + f * u - y)); if (b > y !== d > y && x < ((a - c) * (y - d)) / (b - d) + c) trong = !trong; } if (trong) return -2; } return m - 2; };
/** co: { W, H } nửa cỡ lúc nghỉ; chieu; khoi: mốc của w, t, b, h, k, m; mui: { số mũi: { ra (dương là ra xa khối), xoe (cánh xoè thêm, độ) } }; cham: khe nhỏ nhất, khối lấn tới thì mũi bị đẩy lùi; nac: nấc làm tròn của w, t, b, h, k, m (to thì ít dáng, nhẹ dữ liệu). */
export const deo = (dur, { W, H, chieu, khoi, mui, cham = 0.45, nac = [0.12, 0.12, 0.12, 0.15, 0.15, 0.15] }) => {
  const f = ["w", "t", "b", "h", "k", "m"].map((k) => (khoi[k] ? doc("tx", khoi[k], dur) : () => 0)), bp = {}, M = Object.entries(mui), KH = 1000 / 60;
  // Dáng từng khung: chỉ đổi khi có số lệch quá 0,8 nấc (bớt dáng gần trùng nhau); eo thắt tới đâu ruột cũng còn ít nhất 0,95.
  let giu = f.map(() => 0);
  const Q = Array.from({ length: Math.ceil(dur / KH) + 1 }, (_, i) => { const v = f.map((g) => g(i * KH)); const tr = (x, j, lam = Math.round) => +(lam(x / nac[j] - 1e-6) * nac[j]).toFixed(3) + 0, q = v.map((x, j) => tr(x, j)); if (q[3] < 0) q[3] = Math.max(q[3], Math.min(0, tr(1.48 - W - q[0], 3, Math.ceil))); if (q.every((x) => !x) || v.some((x, j) => Math.abs(x - giu[j]) > 0.8 * nac[j])) giu = q; return giu; });
  const F = dangNe(dur, "o", (t) => Q[Math.round(t / KH)], nac);
  // Khối đang hiện thật ở lúc t. Đúng lúc đổi dáng thì tính cả dáng trước lẫn dáng sau, và mũi có mốc riêng ở đó, nên màn nào cũng giữ được khe.
  const LUC = F.hinh.map(([n, q]) => { const o = F.bp[n].op?.split(", ").map((x) => x.split("L ").map(Number)) ?? [[0, 1]], D = []; let a = o[0][1] ? 0 : null; o.forEach(([t, v], i) => { if (i && v && !o[i - 1][1]) a = o[i - 1][0]; if (i && !v && o[i - 1][1]) { D.push([a, t]); a = null; } }); if (a !== null) D.push([a, dur]); return { D, P: diemO(W, H, q) }; });
  const DOI = [...new Set(LUC.flatMap(({ D }) => D.flat()))].filter((t) => t > 0 && t < dur), dang = (t) => LUC.filter(({ D }) => D.some(([a, b]) => t >= a - 0.01 && t <= b + 0.01)).map(({ P }) => P);
  for (const [n, { ra, xoe }] of M) {
    const i = +n, [a, b] = HUONG[i], R = doc("tx", ra, dur), X = doc("tx", xoe, dur), o = `${12 + a * XA(chieu)} ${12 + b * XA(chieu)}`;
    const di = (t) => { const r = R(t), x = X(t), du = (v) => dang(t).every((D) => khe(D, diemMui(i, chieu, v, x)) >= cham); if (t <= 0 || t >= dur || du(r)) return r; let p = r, q = r + 9; for (let j = 0; j < 18; j++) { const z = (p + q) / 2; if (du(z)) q = z; else p = z; } return q; };
    bp[`c${i}`] = khung(dur, o, undefined, (t) => ({ [a ? "tx" : "ty"]: (a + b) * di(t) }), DOI);
    for (const h of [1, -1]) bp[`m${i}${h > 0 ? "a" : "b"}`] = khung(dur, o, `c${i}`, (t) => ({ r: chieu * h * X(t) }));
  }
  // Cánh thứ hai bắt đầu lùi vào 0,35 đơn vị để hai đầu tròn ở chóp không chồng mép lên nhau (chồng thì mép chóp đậm hơn hình gốc).
  const ten = (c) => M.map(([n]) => { const [a, b] = HUONG[n], x = XA(chieu); return [1, -1].map((h) => { const u = chieu * a - h * b, v = chieu * b + h * a, e = h > 0 ? 0 : 0.25; return net(`m${n}${h > 0 ? "a" : "b"}`, `M${12 + a * x + e * u} ${12 + b * x + e * v}l${(3 - e) * u} ${(3 - e) * v}`, c); }).join(""); }).join("");
  const lop = (no, kieu, mau) => `<g data-lop="" style="${kieu}" stroke-linejoin="round" stroke-width="2">${F.hinh.map(([p, q], i) => `<path ${mau ? 'data-color="color-2" ' : ""}data-part="${p}" d="${duongO(W, H, no)(q)}" ${i ? AN : ""}/>`).join("")}</g>`, C2 = "var(--hi-c2,currentColor)";
  return {
    spec: spec(dur, { ...F.bp, ...nhe(bp) }, { tron: true }),
    ve: { outline: lop(0, `fill:none;stroke:${C2}`, 1) + ten(1), "outline-duo": mo(0.3, lop(0, `fill:${C2}`, 1)) + lop(0, "fill:none;stroke:currentColor") + ten(1), fill: lop(1, `fill:${C2}`, 1) + ten(1), "fill-duo": mo(0.4, lop(1, `fill:${C2}`, 1)) + ten(1) },
  };
};
/** Hai mũi đối nhau cùng mốc. */
export const doiMui = (i, m) => ({ [i]: m, [i + 2]: m });
export const X = { W: 3, H: 9.6667 }, Y = { W: 9.6667, H: 3 };
// ===== obj-size-increase-x: tháp thạch ngồi phịch =====
export default {
  y: "Tháp thạch: khối cao rướn lên thon lại, hai mũi tên bị hút theo, rồi khối ngồi phịch xuống, bụng bè ra hai bên hích hai mũi văng dạt, hai vai nong theo cho cả khối rộng gần gấp đôi, rung rinh một cái rồi đứng cao trở lại",
  ...deo(900, {
    ...X, chieu: -1, nac: [0.2, 0.2, 0.2, 0.25, 0.25, 0.25],
    khoi: {
      w: "170S -.5, 200L -.5, 330S 1.6, 440S 2.3, 510L 2.3, 690G -.25, 810G 0", h: "170S -.4, 200L -.4, 335O 1.3, 440S .25, 510L .25, 600S 0",
      t: "170S .85, 200L .85, 300F -2.6, 360O -3, 440S -2.4, 510L -2.4, 690G .35, 810G 0", k: "200L 0, 300F 0, 400S .5, 500S 0",
    },
    mui: doiMui(1, { ra: "170S -1.3, 217L -1.3, 360O .8, 510L .8, 700G -.3, 840G 0", xoe: "170S -5, 217L -5, 350O 14, 510L 14, 690G -2, 820G 0" }),
  }),
};
