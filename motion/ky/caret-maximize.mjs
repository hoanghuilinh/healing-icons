import { AN, mang, net, spec } from "./_dung.mjs";
import { ghiGon, hamMoc, hinhTam, tamGiac, veTam } from "./caret-down.mjs";
// Gốc của caret chéo (tam giác vuông cân, góc vuông chỉ theo đường chéo): maximize, minimize, maximize-diagonal, minimize-diagonal. Cách dùng:
//   T = hinhGoc([x, y], [a, b], L): góc vuông (tâm bo) ở x y, hai cạnh đi về phía a (ngang, 1 phải, -1 trái) và b (dọc, 1 xuống, -1 lên), dài L. T.n là hướng chỉ, T.u là hướng dọc cạnh huyền (n quay phải 90 độ), T.tam là trọng tâm.
//   dao(D, [[ten, T, { o, r, tien, ngang, x, y }, { sau, xoe, mui }, [a, b]], ...], them): mỗi tam giác một tên và một bộ mốc. o mặc định là trọng tâm.
//     tien: dời theo hướng chỉ, ngang: dời dọc cạnh huyền (hai tam giác đối nhau cùng dấu là trượt ngược chiều), x y: dời theo trục màn hình. Dãy mốc hay hàm theo ms đều được.
//     Bẹp (không cần thì bỏ, nhẹ hơn nhiều): sau: cạnh huyền dồn về phía góc vuông, xoe: hai góc nhọn dạt ra, mui: góc vuông thụt vào; chỉ trong quãng [a, b] ms.
//   veGocs([[ten, T, path, mau], ...], bep): bep = true nếu spec có bẹp; mau 2 là tam giác phụ (màu 2, mờ ở Fill Duo).
const V = Math.SQRT1_2;
export const hinhGoc = (P, [a, b], L) => {
  const X = [P[0] + a * L, P[1]], Y = [P[0], P[1] + b * L];
  return { ...hinhTam(0, a * b > 0 ? [P, X, Y] : [P, Y, X], 1 / 3), n: [-a * V, -b * V], u: [b * V, -a * V], tam: `${+(P[0] + (a * L) / 3).toFixed(3)} ${+(P[1] + (b * L) / 3).toFixed(3)}` };
};
const ham = (m, D) => (typeof m === "function" ? m : hamMoc(m, D));
/** Nhân cả dãy mốc với k, giữ đường cong. */
const nhan = (m, k) => m.replace(/([OGFPSL]?\s+)(-?[\d.]+)\s*(?=,|$)/g, (_, c, v) => `${c}${+(v * k).toFixed(3)}`);
export const dich = (T, { tien, ngang, x, y }, D) => {
  const K = [[tien, T.n], [ngang, T.u], [x, [1, 0]], [y, [0, 1]]].filter(([m]) => m);
  return Object.fromEntries(["tx", "ty"].map((k, i) => {
    const C = K.filter(([, v]) => v[i]);
    if (!C.length) return null;
    if (C.length === 1 && typeof C[0][0] === "string") return [k, nhan(C[0][0], C[0][1][i])];
    const F = C.map(([m, v]) => [ham(m, D), v[i]]);
    return [k, ghiGon((t) => F.reduce((s, [f, v]) => s + f(t) * v, 0), 0, D)];
  }).filter(Boolean));
};
export const bepGoc = (T, { sau = "0L 0", xoe = "0L 0", mui = "0L 0" }, D) => {
  const [s, e, m] = [sau, xoe, mui].map((v) => ham(v, D)), dau = T.bo.map((p) => Math.sign((p[0] - T.bo[0][0]) * T.u[0] + (p[1] - T.bo[0][1]) * T.u[1]));
  return (t) => T.bo.map((_, i) => [0, 1].map((k) => (i ? T.n[k] * s(t) + T.u[k] * dau[i] * e(t) : -T.n[k] * m(t))));
};
export const dao = (D, ds, them = {}) => spec(D, Object.assign({}, them, ...ds.map(([ten, T, { o = T.tam, r, ...k }, bep, quang]) => tamGiac(D, T, ten, { o, ...(r ? { r } : {}), ...dich(T, k, D) }, bep && bepGoc(T, bep, D), quang))), { tron: true });
const so = (n) => +n.toFixed(3);
/** Mảnh viền cho quãng bẹp (tên trùng với tamGiac): ba cạnh đầu phẳng, góc vuông là cung, hai góc nhọn là đĩa tròn nên góc mở rộng hẹp thế nào mép ngoài cũng trơn. */
const manh = ({ bo, R }, ten, c) => bo.map((p, i) => {
  const q = bo[(i + 1) % 3], L = Math.hypot(q[0] - p[0], q[1] - p[1]), d = [(q[0] - p[0]) / L, (q[1] - p[1]) / L], n = [d[1] * R, -d[0] * R], D = R + 1, [u, v] = [i ? 0.1 : 0.25, i === 2 ? 0.25 : 0.1];
  const canh = net(`${ten}c${i}`, `M${so(p[0] + n[0] - d[0] * u)} ${so(p[1] + n[1] - d[1] * u)}L${so(q[0] + n[0] + d[0] * v)} ${so(q[1] + n[1] + d[1] * v)}`, c, AN).replace('linecap="round"', 'linecap="butt"');
  if (i) return canh + mang(`${ten}g${i}`, `M${so(p[0] - D)} ${so(p[1])}a${so(D)} ${so(D)} 0 1 0 ${so(2 * D)} 0a${so(D)} ${so(D)} 0 1 0 ${so(-2 * D)} 0Z`, c, AN);
  const g = Math.atan2(n[1], n[0]), [x, y] = [g - Math.PI / 2 - 0.2, g + 0.2].map((k) => `${so(p[0] + R * Math.cos(k))} ${so(p[1] + R * Math.sin(k))}`);
  return canh + net(`${ten}g0`, `M${x}A${so(R)} ${so(R)} 0 0 1 ${y}`, c, AN).replace('linecap="round"', 'linecap="butt"');
}).join("");
/** bep: true khi spec có bẹp (thêm mảnh viền); icon chỉ dời và xoay thì bỏ cho nhẹ. */
export const veGocs = (ds, bep = false) => {
  const v = ds.map(([ten, T, P, c]) => { const k = veTam(P, ten, { c, mo: c === 2 }); return bep ? { ...k, outline: k.outline + manh(T, ten, c), "outline-duo": k["outline-duo"] + manh(T, ten, 1) } : k; });
  return Object.fromEntries(["outline", "outline-duo", "fill", "fill-duo"].map((s) => [s, v.map((k) => k[s]).join("")]));
};
/** Bốn tam giác ở bốn góc: a trên trái, b trên phải, c dưới phải, d dưới trái. */
export const BON = { a: hinhGoc([4, 4], [1, 1], 4.528), b: hinhGoc([20, 4], [-1, 1], 4.528), c: hinhGoc([20, 20], [-1, -1], 4.528), d: hinhGoc([4, 20], [1, -1], 4.528) };
/** Chốt bung: bốn góc cùng bị nén `nen` vào giữa xong lúc `t0`; chốt nào tới lượt (gio: ms bật của a, b, c, d) thì văng ra `ra` trong `lau` ms (quãng nén + ra chia cho lau giữ dưới .054 để không nhảy khung), cả cụm còn lại bị giật lùi `giat` về phía đối diện. Chốt bung sớm chờ ở ngoài tới `giu` (còn trôi ra thêm .3 và bớt nghiêng một phần tư, không chết cứng) để có lúc cả bốn cùng mở, rồi cùng về. */
export const chot = (D, { nen, t0, gio, ra, giat, nghieng, ve, giu, lau = 125 }) => {
  const phat = Object.entries(gio).map(([k, t]) => [BON[k].n, hamMoc(`${t}L 0, ${t + 65}S ${-giat}, ${t + 200}S 0`, D)]), lac = (i) => (t) => phat.reduce((s, [n, f]) => s + n[i] * f(t), 0);
  return dao(D, Object.entries(BON).map(([k, T]) => { const g = gio[k], d = k === "a" || k === "c" ? 1 : -1, h = Math.max(g + lau + 25, giu); return [k, T, {
    tien: `${t0}S ${-nen}, ${g}L ${-nen}, ${g + lau}S ${ra - 0.3}, ${h}S ${ra}, ${ve[0]}S ${-ra * 0.13}, ${ve[1]}G 0`, x: lac(0), y: lac(1),
    r: `${g}L 0, ${g + lau - 15}S ${nghieng * d}, ${h - 10}S ${nghieng * 0.75 * d}, ${ve[0] - 60}S ${-nghieng * 0.25 * d}, ${ve[0] + 50}G 0`,
  }]; }));
};
const P = {
  DP: { net: "M20.3333 15.472v4.528c0 .184-.1493.3333-.3333.3333h-4.528c-.2973 0-.4453-.3587-.236-.5693l4.528-4.528c.2093-.2093.5693-.0613.5693.236Z", to: "M20.5107 14.24c-.5-.208-1.0693-.0933-1.4533.2893l-4.528 4.528c-.3827.3827-.496.9533-.2893 1.4533s.6907.8227 1.232.8227h4.528c.7347 0 1.3333-.5987 1.3333-1.3333v-4.528c0-.5413-.3227-1.0253-.8227-1.232Z" },
  DT: { net: "M8.528 20.3333H4c-.184 0-.3333-.1493-.3333-.3333v-4.528c0-.2973.3587-.4453.5693-.236l4.528 4.528c.2093.2093.0613.5693-.236.5693Z", to: "M4.9427 14.528c-.3827-.3827-.952-.496-1.4533-.2893-.5.2067-.8227.6907-.8227 1.232v4.528c0 .7347.5987 1.3333 1.3333 1.3333h4.528c.5413 0 1.0253-.3227 1.232-.8227s.0933-1.0707-.2893-1.4533l-4.528-4.528Z" },
  TP: { net: "M15.472 3.6667h4.528c.184 0 .3333.1493.3333.3333v4.528c0 .2973-.3587.4453-.5693.236l-4.528-4.528c-.2093-.2093-.0613-.5693.236-.5693Z", to: "M20 2.6667h-4.528c-.5413 0-1.0253.3227-1.232.8227s-.0933 1.0707.2893 1.4533l4.528 4.528c.256.256.5947.3907.9413.3907.172 0 .3453-.0333.512-.1027.5-.2067.8227-.6907.8227-1.232V4c0-.7347-.5987-1.3333-1.3333-1.3333Z" },
  TT: { net: "M3.6667 8.528V4c0-.184.1493-.3333.3333-.3333h4.528c.2973 0 .4453.3587.236.5693l-4.528 4.528c-.2093.2093-.5693.0613-.5693-.236Z", to: "M8.528 2.6667H4c-.7347 0-1.3333.5987-1.3333 1.3333v4.528c0 .5413.3227 1.0253.8227 1.232.1667.0693.34.1027.512.1027.3467 0 .6853-.136.9413-.3907l4.528-4.528c.3827-.3827.496-.9533.2893-1.4533s-.6907-.8227-1.232-.8227Z" },
};
export default {
  y: "Bốn góc bị nén chụm vào giữa như bốn chốt lò xo cài chặt, rồi từng chốt tuột bung ra góc của mình theo thế bắt chéo, mỗi cú bung giật cả cụm còn lại lùi về phía đối diện, tới khi cả bốn cùng mở thì thu về",
  spec: chot(940, { nen: 2.1, t0: 185, gio: { a: 225, c: 295, b: 365, d: 435 }, ra: 2.2, giat: 0.55, nghieng: 9, giu: 585, ve: [780, 900] }),
  ve: veGocs([["b", BON.b, P.TP, 2], ["d", BON.d, P.DT, 2], ["a", BON.a, P.TT, 1], ["c", BON.c, P.DP, 1]]),
};
