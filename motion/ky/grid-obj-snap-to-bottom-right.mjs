import { doc } from "../ky-td/_td.mjs";
import { nhan } from "./grid-empty-obj-bottom-left.mjs";
import { oHut, CHO } from "./grid-obj-snap-to-bottom-left.mjs";
// Ô ngồi trọn vào từng khung, nên khung nới rộng ngang đường chạy, ô thuôn mình lách vào giữa, rồi khung khép ôm lấy ô. Đi ra cũng vậy.
const DUR = 1150, HZ = 50 / 3, doan = (t, v) => `${t - 3}L 0, ${t + 2}S ${v}, ${t + 5.5}L ${v}, ${t + 8.5}S 0`, noi = (L) => L.sort((a, b) => parseFloat(a) - parseFloat(b)).join(", ");
/**
 * Một vòng qua ba khung rồi về nhà. loi: thứ tự các chỗ, chỗ đầu là nhà; qua: mỗi lần tới nơi ô lấn quá bao nhiêu và lôi khung đi theo bấy nhiêu; keo: khung vừa rời bị kéo theo bao nhiêu;
 * cuoi: ô bẹp bao nhiêu lúc về tới nhà (theo chiều chạy), lan: cú lấn cuối.
 */
export const motVong = (loi, { qua, keo = 0, cuoi, lan, T = 5, B = 12, M = 1.95, N = 2 }) => {
  const di = { tx: [], ty: [] }, thop = { x: [], y: [] }, K = Object.fromEntries(loi.slice(1).map((n) => [n, { dx: [], dy: [], mx: [], my: [] }])), cho = [...loi, loi[0]];
  const vi = (n, i) => CHO[n][i] - CHO[loi[0]][i];
  for (let h = 0; h < 4; h++) {
    const t = T + h * B, [p, q] = [cho[h], cho[h + 1]], i = CHO[p][0] === CHO[q][0] ? 1 : 0, a = vi(p, i), b = vi(q, i), s = Math.sign(b - a), q1 = h < 3 ? qua : lan, truc = "xy"[i], ngang = "xy"[1 - i];
    const di1 = `${t}L ${a}, ${t + 8.5}S ${+(b + s * q1).toFixed(4)}, ${t + 12}S ${+b.toFixed(4)}`;
    di["t" + truc].push(h ? di1 : `3S ${-s * 0.5}, ${t}L ${-s * 0.5}, ` + di1.split(", ").slice(1).join(", "));
    thop[ngang].push(doan(t + 0, 1).replace(/^[\d.]+/, t - 1));
    for (const n of [p, q]) if (K[n]) K[n]["m" + ngang].push(doan(t, 1));
    // Khung bị lôi đúng bằng phần ô đã lấn quá chỗ ngồi.
    const f = doc("tx", di1.replace(/([\d.]+)(?=[LS] )/g, (x) => x * HZ), DUR), lan1 = []; for (let u = t + 5; u <= t + 12; u += 0.5) lan1.push([u, Math.max(0, s * (f(u * HZ) - b))]);
    if (K[q]) K[q]["d" + truc].push(lan1.map(([u, v]) => `${u}L ${+(s * v).toFixed(3)}`).join(", "));
    if (keo && K[p]) K[p]["d" + truc].push(`${t + 5}L 0, ${t + 8.5}S ${s * keo}, ${t + 14}S 0`);
  }
  const t = T + 3 * B + 6.5, doc4 = CHO[cho[3]][0] === CHO[loi[0]][0], be = (k) => `${t}L 0, ${t + 3}O ${k}, ${t + 8}S ${(-k * 0.2).toFixed(3)}, ${t + 14}S 0`;
  const canh = (truc, dau) => { const A = noi([...thop[truc]]), doc2 = (truc === "y") === doc4, phia = Math.sign(CHO[loi[0]][doc4 ? 1 : 0] - CHO[cho[3]][doc4 ? 1 : 0]); return `${nhan(dau * N, A)}, ${be(doc2 ? (dau === -phia ? 0 : dau * cuoi) : -dau * cuoi * 0.35)}`.replace(/(\d+)S (-?)0, (\d)/g, "$1S 0, $3"); };
  const khung = Object.fromEntries(Object.entries(K).map(([n, k]) => {
    const g = { a: {}, b: {}, c: {}, d: {} };
    for (const [c, sx, sy] of [["a", -1, -1], ["b", 1, -1], ["c", 1, 1], ["d", -1, 1]]) { if (k.mx.length) g[c].tx = nhan(sx * M, noi(k.mx)); if (k.my.length) g[c].ty = nhan(sy * M, noi(k.my)); }
    return [n, { ...(k.dx.length ? { tx: noi(k.dx) } : {}), ...(k.dy.length ? { ty: noi(k.dy) } : {}), goc: g }];
  }));
  return oHut(DUR, loi[0], { tx: di.tx.join(", "), ty: di.ty.join(", "), x0: canh("x", 1), x1: canh("x", -1), y0: canh("y", 1), y1: canh("y", -1) }, khung);
};
export default {
  y: "Đi một vòng chào hàng xóm: ô rời góc, khung bên trái nới rộng đón rồi khép ôm lấy nó, nó lại thuôn mình chạy lên khung trên, sang khung phải, đủ vòng thì tụt về nhà ngồi phịch",
  ...motVong(["c", "d", "a", "b"], { qua: 0.6, cuoi: 1.5, lan: 0.3 }),
};
