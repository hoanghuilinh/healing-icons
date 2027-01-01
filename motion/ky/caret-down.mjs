import { spec, net, mang, track, AN } from "./_dung.mjs";
import { tai } from "./file.mjs";
// Gốc của họ caret (tam giác). Mọi toạ độ, lực đều viết cho caret chỉ XUỐNG; `H` (độ) xoay cả hình lẫn lực: 0 xuống, 90 trái, 180 lên, 270 phải.
//   ve: veTam(P, "t")            bốn style từ ba path gốc { net, to, duo? } của chính icon (nét, tô, tô Fill Duo).
//   spec: ...tamGiac(dur, T, "t", { o, r, tx, ty }, bep, [a, b])
//     vật cứng (`tk`) xoay quanh `o`, dời; `bep(t)` trả độ dời ba góc [trên trái, trên phải, mũi] so với lúc nghỉ, chỉ dùng trong quãng a..b ms.
//     Ngoài quãng đó là nét liền đúng path gốc (`ty`); trong quãng đó viền là ba cạnh chỉ dài ngắn dọc thân và ba góc bo chỉ dời, xoay: nét luôn dày 2.
//     Mảng tô và mảng mờ (`tf`) theo cùng ba góc. Không cần bẹp thì bỏ `bep`: chỉ còn vật cứng.
//   T = hinhTam(H, bo, R): `bo` là tâm bo ba góc ở hướng xuống, R là bán kính bo của nét giữa (caret lớn 1,3333; caret nhỏ 0,3333).
//   lanGoc(T, i, r, dur): bộ { o, r, tx, ty } để đổ, chao trên góc i mà không trượt (góc bo lăn trên mặt đất). Đổ quanh cạnh thì đưa thẳng `o` là chân cạnh (chanGoc).
//   veVach("v", [P, Q], c, { H, cho }), vach(dur, "v", [P, Q], H, vong, { cho }): vạch võng `vong(t)` đơn vị về hướng H, hai đầu vạch đứng yên.
//   Giới hạn nghiêng: tam giác gần đều nên quá 14,4 độ là đọc ra hướng khác (▷). Giữ tối đa 13 độ; muốn mạnh hơn thì thêm tx, ty.
// Icon dùng bep hay vach phải khai { tron: true }.
const DO = 180 / Math.PI, so = (n, k = 3) => +n.toFixed(k);
/** Xoay một vectơ theo hướng H. */
export const huong = (H, [x, y]) => { const c = Math.round(Math.cos(H / DO)), s = Math.round(Math.sin(H / DO)); return [x * c - y * s, x * s + y * c]; };
/** Đọc dãy mốc như hàm theo ms. */
export const hamMoc = (moc, dur) => { const T = track("t", moc, dur); return (t) => tai(T, t); };
const luoi = (dur) => dur / Math.max(2, Math.round(dur * 0.06));
/** Mốc đổi hình phải nằm giữa hai khung 60 và 120 hình/giây của máy chạy (cách mốc khung dưới 0,5 ms thì bị bỏ, nét mờ nửa khung): lùi a, đẩy b tới chỗ an toàn. */
const lechLuoi = ([a, b], dur) => { const g = luoi(dur) / 2, xau = (t) => [g, 1000 / 120].some((k) => t % k < 1.5 || t % k > k - 3); while (a > 1 && xau(a)) a--; while (b < dur - 3 && xau(b)) b++; return [a, b]; };
/** Ghi hàm thành dãy mốc trùng khung 60 hình/giây của lượt rồi bỏ các mốc nằm sẵn trên đường thẳng (lệch dưới `lech`), cho dữ liệu nhẹ. */
export const ghiGon = (f, a, b, dur = b, lech = 0.012) => {
  const g = luoi(dur), P = [a, ...Array.from({ length: Math.round(dur / g) }, (_, i) => i * g).filter((t) => t > a + 1 && t < b - 1), b].map((t) => [t, f(t)]), n = P.length - 1, giu = [P[0]];
  const chon = (i, j) => { let xa = lech, k = 0; for (let m = i + 1; m < j; m++) { const u = P[i][1] + ((P[j][1] - P[i][1]) * (P[m][0] - P[i][0])) / (P[j][0] - P[i][0]), e = Math.abs(u - P[m][1]); if (e > xa) { xa = e; k = m; } } if (k) { chon(i, k); giu.push(P[k]); chon(k, j); } };
  chon(0, n); giu.push(P[n]);
  return (a > 0 ? `0L ${so(P[0][1])}, ` : "") + giu.map(([t, v]) => `${so(t, 2)}L ${so(v)}`).join(", ");
};
const kenh = (F, a, b, dur) => Object.fromEntries(Object.entries(F).map(([k, f]) => [k, ghiGon(f, a, b, dur, k === "r" || k === "k" ? 0.2 : /^s/.test(k) ? 0.003 : 0.018)]));
const doi = ([a, b], trong) => (trong ? `0L 0, ${a}L 0, ${a + 1}L 1, ${b}L 1, ${b + 1}L 0` : `0L 1, ${a}L 1, ${a + 1}L 0, ${b}L 0, ${b + 1}L 1`);
export const hinhTam = (H, bo, R = 1.3333) => ({ H, R, bo: bo.map((p) => { const [x, y] = huong(H, [p[0] - 12, p[1] - 12]); return [x + 12, y + 12]; }) });
/** Điểm góc i chạm đất (mép ngoài), dạng "x y". */
export const chanGoc = (T, i, [x, y] = [0, 1]) => { const [a, b] = huong(T.H, [x * (T.R + 1), y * (T.R + 1)]); return `${so(T.bo[i][0] + a)} ${so(T.bo[i][1] + b)}`; };
export const lanGoc = (T, i, r, dur) => { const f = hamMoc(r, dur), [x, y] = huong(T.H, [1, 0]), k = (T.R + 1) / DO; return { o: T.bo[i].map((v) => so(v)).join(" "), r, ...(x ? { tx: ghiGon((t) => x * k * f(t), 0, dur) } : {}), ...(y ? { ty: ghiGon((t) => y * k * f(t), 0, dur) } : {}) }; };
// Cạnh i nối góc i với góc i + 1, nằm cách tâm bo R về phía ngoài.
const canh = (V, i, R) => { const p = V[i], q = V[(i + 1) % 3], dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy); return { g: Math.atan2(dy, dx) * DO, L, m: [(p[0] + q[0]) / 2 + (dy / L) * R, (p[1] + q[1]) / 2 - (dx / L) * R] }; };
const gan = (g) => ((((g + 180) % 360) + 360) % 360) - 180;
const netPhang = (...k) => net(...k).replace('linecap="round"', 'linecap="butt"');
/** Nét của các mảnh viền: ba cạnh rồi ba góc (cung dài dư 12 độ mỗi đầu để góc đổi độ mở vẫn liền). */
const manh = ({ bo: V, R }, ten, c) => [0, 1, 2].map((i) => {
  const e = canh(V, i, R), r = (e.L / 2 + 0.25), u = [Math.cos(e.g / DO) * r, Math.sin(e.g / DO) * r];
  const g0 = canh(V, (i + 2) % 3, R).g - 90, g1 = g0 + gan(e.g - 90 - g0), [a, b] = [g0 - 12, g1 + 12].map((g) => [V[i][0] + R * Math.cos(g / DO), V[i][1] + R * Math.sin(g / DO)]);
  return netPhang(`${ten}c${i}`, `M${so(e.m[0] - u[0])} ${so(e.m[1] - u[1])}L${so(e.m[0] + u[0])} ${so(e.m[1] + u[1])}`, c, AN) + netPhang(`${ten}g${i}`, `M${so(a[0])} ${so(a[1])}A${R} ${R} 0 ${g1 - g0 + 24 > 180 ? 1 : 0} 1 ${so(b[0])} ${so(b[1])}`, c, AN);
}).join("");
/** T: có khi hình có quãng bẹp. c: màu của tam giác ở Outline và Fill; mờ: Fill Duo tô mờ hay đậm. */
export const veTam = (P, ten = "t", { T, c = 1, mo = true } = {}) => {
  const vien = (k) => net(`${ten}y`, P.net, k) + (T ? manh(T, ten, k) : "");
  return { outline: vien(c), "outline-duo": mang(`${ten}f`, P.net, 2, 'opacity=".3"') + vien(1), fill: mang(`${ten}f`, P.to, c), "fill-duo": mang(`${ten}f`, P.duo ?? P.to, mo ? 2 : 1, mo ? 'opacity=".4"' : "") };
};
export const tamGiac = (dur, T, ten, cung, bep, quang = [0, dur]) => {
  const tk = `${ten}k`, o = T.bo.map((p) => p.map((v) => so(v)).join(" ")), nen = { o: cung.o, up: tk };
  if (!bep) return { [tk]: cung, [`${ten}y`]: nen, [`${ten}f`]: nen };
  const [a, b] = lechLuoi(quang, dur), nho = new Map(), V = (t) => { if (!nho.has(t)) { const d = bep(t); nho.set(t, T.bo.map((p, i) => { const q = huong(T.H, d[i]); return [p[0] + q[0], p[1] + q[1]]; })); } return nho.get(t); };
  const tam = [0, 1].map((k) => (T.bo[0][k] + T.bo[1][k] + T.bo[2][k]) / 3), giua = (t, k) => { const v = V(t); return (v[0][k] + v[1][k] + v[2][k]) / 3 - tam[k]; };
  // Ma trận đưa ba góc nghỉ tới ba góc đang bẹp, tách thành góc, xiên, co giãn.
  const aff = (t) => { const v = V(t), B = T.bo, [p, q] = [1, 2].map((i) => [B[i][0] - B[0][0], B[i][1] - B[0][1]]), [m, n] = [1, 2].map((i) => [v[i][0] - v[0][0], v[i][1] - v[0][1]]), D = p[0] * q[1] - q[0] * p[1]; const A = (m[0] * q[1] - n[0] * p[1]) / D, C = (n[0] * p[0] - m[0] * q[0]) / D, X = (m[1] * q[1] - n[1] * p[1]) / D, Y = (n[1] * p[0] - m[1] * q[0]) / D, sx = Math.hypot(A, X), de = A * Y - X * C; return { r: Math.atan2(X, A) * DO, k: Math.atan2(A * C + X * Y, de) * DO, sx, sy: de / sx }; };
  const K = {}, op = doi([a, b], true);
  for (const i of [0, 1, 2]) {
    const e = canh(T.bo, i, T.R), l = T.bo[i], j = (i + 2) % 3, g = (t, x) => gan(canh(V(t), x, T.R).g - canh(T.bo, x, T.R).g), ngang = Math.abs(Math.cos(e.g / DO)) > 0.999, doc = Math.abs(Math.sin(e.g / DO)) > 0.999;
    // Cạnh xiên: hộp của nó không song song trục, nên thân nét được xoay về trục riêng bằng cặp r, sx không được; dài ngắn nhờ co dọc thân qua xiên.
    const co = (t) => canh(V(t), i, T.R).L / e.L;
    K[`${ten}c${i}`] = { o: e.m.map((v) => so(v)).join(" "), up: tk, op, ...kenh({ tx: (t) => canh(V(t), i, T.R).m[0] - e.m[0], ty: (t) => canh(V(t), i, T.R).m[1] - e.m[1], ...(ngang ? { r: (t) => g(t, i), sx: co } : doc ? { r: (t) => g(t, i), sy: co } : (() => {
      const G = e.g / DO, M = (t) => { const q = co(t) - 1, h = g(t, i) / DO, c = Math.cos(G), s = Math.sin(G), A = 1 + q * c * c, B = q * c * s, D = 1 + q * s * s, ch = Math.cos(h), sh = Math.sin(h), x = ch * A - sh * B, y = sh * A + ch * B, z = ch * B - sh * D, w = sh * B + ch * D, sx = Math.hypot(x, y), de = x * w - y * z; return { r: Math.atan2(y, x) * DO, k: Math.atan2(x * z + y * w, de) * DO, sx, sy: de / sx }; };
      return Object.fromEntries(["r", "k", "sx", "sy"].map((k) => [k, (t) => M(t)[k]]));
    })()) }, a, b, dur) };
    K[`${ten}g${i}`] = { o: o[i], up: tk, op, ...kenh({ tx: (t) => V(t)[i][0] - l[0], ty: (t) => V(t)[i][1] - l[1], r: (t) => (g(t, i) + g(t, j)) / 2 }, a, b, dur) };
  }
  return { [tk]: cung, [`${ten}y`]: { ...nen, op: doi([a, b], false) }, [`${ten}f`]: { o: tam.map((v) => so(v)).join(" "), up: tk, ...kenh({ tx: (t) => giua(t, 0), ty: (t) => giua(t, 1), ...Object.fromEntries(["r", "k", "sx", "sy"].map((k) => [k, (t) => aff(t)[k]])) }, a, b, dur) }, ...K };
};
/** Bẹp theo trục mũi. sau: cạnh đáy dồn về phía mũi (âm là kéo giãn), xoe: hai góc đáy dạt ra mỗi bên, mui: mũi thụt vào; đều là hàm theo ms. */
export const bepMui = ({ sau = () => 0, xoe = () => 0, mui = () => 0 }) => (t) => [[-xoe(t), sau(t)], [xoe(t), sau(t)], [0, -mui(t)]];
// Vạch võng là một hình tô liền, mép trơn: hai nửa (gãy ở chỗ đặt lực `cho`) xoay theo dây cung; phần cong thêm là một múi cubic co giãn theo độ võng,
// cộng vào mép lồi (trắng) và cắt khỏi mép lõm (đen) trong mặt nạ. Nhờ vậy không có chuỗi mảnh chồng mép; độ dày lệch dưới 4%.
// Múi vẽ sẵn ở độ võng VON, nên co giãn 1 là võng VON đơn vị.
const VON = 2;
const mui = (p) => { const D = p * (1 - p) * (1 - p * p - (1 - p) ** 2), a = (1 - p) * (1 - (1 - p) ** 2) / D, b = (1 - p) / D; const q = 1 - p, a2 = (1 - q) * (1 - (1 - q) ** 2) / D, b2 = (1 - q) / D;
  // Nửa đầu tính từ P, nửa sau tính từ Q; y = a x - b x^3 (1 ở chỗ đặt lực), bớt dây cung x / p.
  return [[p, a, b], [q, a2, b2]].map(([x, m, n]) => ({ x, goc: m, y: (u) => (m - 1 / x) * u - n * u ** 3, dy: (u) => m - 1 / x - 3 * n * u * u })); };
/** Độ dốc cuối vạch (ở Q) khi võng 1 đơn vị, chia chiều dài vạch: góc của vật gắn ở Q là -atan(võng * docCuoi / dài). */
export const docCuoi = (cho) => mui(cho)[1].goc;
/** Vạch thẳng từ P tới Q: nét liền lúc nghỉ và hình võng. H, cho phải giống lúc gọi `vach`. nghi: hình nghỉ riêng của icon (data-part `<ten>y`) nếu không phải nét thẳng. */
// DU: nửa vạch lấn qua khớp giữa vừa đủ phủ khe nêm ở mép lồi; mép lõm thì múi đen dừng sớm 0,15 để hai nửa không cắt chéo nhau.
export const veVach = (ten, [P, Q], c = 1, { H = 0, cho = 0.5, nghi } = {}) => {
  const L = Math.hypot(Q[0] - P[0], Q[1] - P[1]), n = huong(H, [0, 1]), DU = 0.3;
  const nua = mui(cho).map((m, k) => {
    const G = k ? Q : P, u = (k ? P : Q).map((v, i) => (v - G[i]) / L), d = m.x * L, e = k ? "b" : "a", chieu = u[0] * n[1] - u[1] * n[0] > 0 ? 0 : 1;
    const q = (s, y) => `${so(G[0] + u[0] * s + n[0] * y)} ${so(G[1] + u[1] * s + n[1] * y)}`;
    const cung = (s0, s1, mep, day) => { const w = (s1 - s0) / 3, [y0, y1] = [s0, s1].map((s) => m.y(s / L) * VON), [t0, t1] = [s0, s1].map((s) => (m.dy(s / L) / L) * VON); return `M${q(s0, mep + y0)}C${q(s0 + w, mep + y0 + t0 * w)} ${q(s1 - w, mep + y1 - t1 * w)} ${q(s1, mep + y1)}L${q(s1, mep - day)}L${q(s0, mep - day)}Z`; };
    const to = (part, mau, duong) => `<path data-part="${ten}${e}${part}" fill="${mau}" d="${duong}"/>`;
    return [`<path data-part="${ten}${e}" fill="#fff" d="M${q(0, 1)}L${q(d, 1)}L${q(d + DU, 0.5)}L${q(d + DU, -0.5)}L${q(d, -1)}L${q(0, -1)}A1 1 0 0 ${chieu} ${q(0, 1)}Z"/>` + to("1", "#fff", cung(0, d + DU, 1, 1.6)) + to("2", "#fff", cung(0, d + DU, -1, 1.6)), to("3", "#000", cung(-0.15, d - 0.15, -1, 6)) + to("4", "#000", cung(-0.15, d - 0.15, 1, 6))];
  });
  return (nghi ?? net(`${ten}y`, `M${P[0]} ${P[1]}L${Q[0]} ${Q[1]}`, c)) + `<mask id="ID${ten}" maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">${nua[0][0]}${nua[1][0]}${nua[0][1]}${nua[1][1]}</mask><g data-lop="" mask="url(#ID${ten})">${mang(`${ten}m`, "M-12-12h48v48h-48z", c, AN)}</g>`;
};
/** vong(t): độ võng về hướng H (âm là vồng ngược). cung: { tx, ty } dời cả vạch (`<ten>y` cũng đi theo). cho: chỗ đặt lực, 0 đến 1 tính từ P. */
export const vach = (dur, ten, [P, Q], H, vong, { cho = 0.5, cung = {} } = {}) => {
  // Chỉ đổi sang hình võng khi lệch quá 0,1 (nhỏ hơn thì mắt không thấy), nên phần lớn lượt là một nét liền.
  let a = 1, b = dur - 3; while (a < b && Math.abs(vong(a + 1)) < 0.1) a++; while (b > a && Math.abs(vong(b - 1)) < 0.1) b--;
  [a, b] = lechLuoi([a, b], dur);
  const L = Math.hypot(Q[0] - P[0], Q[1] - P[1]), n = huong(H, [0, 1]), doc = n[0] ? "sx" : "sy", ngang = n[0] ? "sy" : "sx", K = {};
  // Múi không dùng ở chiều võng này thì tắt hẳn: co về 0 vẫn để lại một sợi mảnh.
  const tat = (dau) => { const M = [[0, 0]]; let v = 0; for (let t = a; t <= b; t++) { const w = vong(t) * dau > 0 ? 1 : 0; if (w !== v) { M.push([t, v], [t + 0.6, w]); v = w; } } return M.slice(1).map(([t, x]) => `${t}L ${x}`).join(", ").replace(/^/, M[1]?.[0] > 0 ? "0L 0, " : ""); }, che = { 1: tat(1), "-1": tat(-1) };
  mui(cho).forEach((m, k) => {
    const G = k ? Q : P, u = (k ? P : Q).map((v, i) => (v - G[i]) / L), e = ten + (k ? "b" : "a"), d = m.x * L, chieu = Math.sign(u[0] * n[1] - u[1] * n[0]);
    K[e] = { o: G.map((v) => so(v)).join(" "), ...cung, ...kenh({ r: (t) => chieu * Math.atan2(vong(t), d) * DO, [ngang]: (t) => Math.hypot(vong(t), d) / d }, a, b, dur) };
    [[1, 1], [-1, -1], [-1, 1], [1, -1]].forEach(([mep, dau], i) => { K[`${e}${i + 1}`] = { o: `${so(G[0] + n[0] * mep)} ${so(G[1] + n[1] * mep)}`, up: e, ...(che[dau] ? { op: che[dau] } : { op: "0L 0" }), ...kenh({ [doc]: (t) => (dau > 0 ? Math.max(0, vong(t)) : Math.min(0, vong(t))) / VON }, a, b, dur) }; });
  });
  return { [`${ten}y`]: { o: "12 12", ...cung, op: doi([a, b], false) }, [`${ten}m`]: { o: "12 12", op: doi([a, b], true) }, ...K };
};

export const DON = [[5.3, 7.6667], [18.7, 7.6667], [12, 18.2312]];
const T = hinhTam(0, DON), D = 920;
export default {
  y: "Tam giác được nhấc nghiêng lên, rơi cắm mũi xuống đất, mũi lún bẹp, cả khối nặng chao hẳn sang phải trên đầu mũi như con quay sắp đổ rồi gượng đứng lại",
  spec: spec(D, tamGiac(D, T, "t", { o: "12 18.231", r: "175S -9, 300F -4, 325L -3, 520S 13, 550L 13, 740S -4, 880G 0", tx: "175S -.9, 300F -.6, 325L -.6, 520S .5, 550L .5, 740S -.3, 880G 0", ty: "175S -2.6, 300F 0" },
    bepMui({ sau: hamMoc("298L 0, 345O 1.6, 460S -.3, 560G 0", D), xoe: hamMoc("298L 0, 345O .55, 460S -.1, 560G 0", D) }), [297, 561]), { tron: true }),
  ve: veTam({
    net: "M13.1267 18.9453 19.8267 8.3813C20.3893 7.4933 19.752 6.3333 18.7 6.3333H5.3C4.2493 6.3333 3.6107 7.4933 4.1733 8.3813L10.8733 18.9453C11.3973 19.7707 12.6013 19.7707 13.1253 18.9453H13.1267Z",
    to: "M18.6987 5.3333H5.3013c-.8507 0-1.6347.4627-2.044 1.208s-.3827 1.656.0733 2.3747l6.6987 10.564c.4307.6787 1.1667 1.0827 1.9707 1.0827s1.54-.4053 1.9707-1.0827l6.7-10.5653c.4547-.7187.4827-1.6293.0733-2.3747s-1.1933-1.208-2.044-1.208Z",
  }, "t", { T }),
};
