import { spec, net, mang, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { gon, yenNghi } from "./arrow-trend-down.mjs";
import { netNac } from "./redo-2.mjs";
import { nhan } from "./pict-in-pict-bottom-left.mjs";
import { gomNac } from "./reuse.mjs";
import { tenManh, CHEO } from "./arrow-down-to-line.mjs";
// ===== Dùng chung cho share-up-left, -left-2, -right, -right-2: hộp mềm hở một góc trên, mũi tên chéo đi qua góc hở =====
//   const B = hopMem(DUR, H, { mem, hop, ten, tenDuo, tam, them }); export default { spec: B.spec, ve: veHop(H, B.nac) }
// Hộp vẽ liền nét theo nấc, mỗi khung hình hiện đúng một nấc nên nét luôn dày 2. Hình viết theo toạ độ (u, v) tính từ góc kín (góc dưới đối diện chỗ hở), u đi ngang, v đi lên, nên trái phải chung một bộ số.
const so = (n) => +n.toFixed(4), R = 2.6667, LP = 6.3333, K = 0.5523, H0 = 1.4728;
/** h: -1 hở góc trên trái, 1 góc trên phải; nho: hộp nhỏ, mũi tên thò ra ngoài (bản -2); toi: thân mũi tên dài nhất khi động. */
export const hinhShare = (h, nho, toi = 17) => {
  const ten = (d, l) => ({ mui: [so(12 + h * d), so(12 - d)], huong: [h * CHEO, -CHEO], dai: l * Math.SQRT2, toi, canh: 6.3333 }), goc = (d) => [so(12 - h * d), so(12 + d)];
  return { h, hop: { F: goc(8.3333), S: nho ? 14 : 16.6667 }, khoi: { F: goc(nho ? 10 : 9.3333), S: nho ? 15.3333 : 17.3333, r: 3.6667 }, ten: ten(8.3333, 8.3333), ...(nho ? { tenDuo: ten(9, 9.3333) } : {}) };
};
/** Mốc mềm (đơn vị, mặc định 0). lom: góc kín lún vào lòng hộp (âm là lồi ra ngoài), theo mỗi trục; ma, mb: mép cạnh đứng, cạnh ngang ở chỗ hở mọc dài thêm (âm là rụt); xoe: hai mép bẻ ra ngoài; phong: bốn cạnh phồng ra; gan: góc hở của Fill Duo lún vào (âm là lồi). */
const MEM = ["lom", "ma", "mb", "xoe", "phong", "gan"];
// Một góc bo ở gốc toạ độ: đầu a trên mỗi cạnh, điểm giữa m trên đường chéo, hai tay đòn.
const gocMem = (g, r) => { const e = Math.abs(g), k = r * 0.2652; return g >= 0 ? { a: r + g, m: r * 0.2929 + g, p: k + 0.3 * g, q: k + 0.28 * g } : { a: r + 2.4 * e, m: r * 0.2929 - e, p: k + 2.2 * e, q: k + 0.16 * e }; };
// Góc hở của mảng kín: lún vào là bo tròn rộng ra chứ không mẻ.
const gocHo = (g, r) => { const a = r + (g > 0 ? 2.2 : 1.2) * Math.abs(g), m = g > 0 ? a * 0.2929 : r * 0.2929 + g, k = 0.2652 * a; return { a, m, p: k, q: k }; };
const s2 = (V) => V.map((x) => `${+x.toFixed(2)}`.replace(/^(-?)0\./, "$1.")).reduce((p, x) => p + (p && x[0] !== "-" ? " " : "") + x, "");
/** kieu: "vien" nét hở; "nen" mảng nhạt Outline Duo; "khoi" mảng kín Fill Duo. */
const hinh = ({ h }, { F, S, r = R }, [lom, ma, mb, xoe, phong, gan], kieu, le = 2) => {
  const kin = kieu === "khoi", i = kieu === "nen" ? 1 / 3 : 0, N = S - i;
  let q, o = ""; const X = ([u, v]) => [F[0] + h * u, F[1] - v].map((x) => +x.toFixed(le)), toi = (c, ...D) => { const A = D.map(X); o += q ? c + s2(A.flatMap(([x, y]) => [x - q[0], y - q[1]])) : `M${s2(A[0])}`; q = A.at(-1); };
  const g = gocMem(lom, r), n = gocHo(kin ? gan : 0, r), cong = (a, b) => Math.hypot(1, (4 * phong) / Math.max(1, Math.abs(b - a)));
  // Cạnh ngang dưới (v = 0) từ u = b về a, lật trục thì thành cạnh đứng; hệ số góc ở hai đầu theo độ phồng.
  const day = (a, b) => { const l = b - a, t = phong / 0.75; return [[b - l / 3, -t], [a + l / 3, -t], [a, 0]]; }, doc_ = (a, b) => day(-b, -a).map(([u, v]) => [v, -u]);
  const s = (4 * phong) / Math.max(1, S - r - g.a), c = cong(g.a, S - r), h0 = (r / R) * H0;
  const than = () => {
    toi("c", [S, r - h0], [S - r + h0 / c, (-s * -h0) / c], [S - r, 0]);
    if (Math.abs(phong) < 0.02) toi("l", [g.a, 0]); else toi("c", ...day(g.a, S - r));
    toi("c", [g.a - g.p / c, (s * g.p) / c], [g.m + g.q * CHEO, g.m - g.q * CHEO], [g.m, g.m]);
    toi("c", [g.m - g.q * CHEO, g.m + g.q * CHEO], [(s * g.p) / c, g.a - g.p / c], [0, g.a]);
    if (Math.abs(phong) < 0.02) toi("l", [0, S - r]); else toi("c", ...doc_(g.a, S - r));
    toi("c", [(s * h0) / c, S - r + h0 / c], [r - h0, S], [r, S]);
  };
  const A = [S + xoe, LP + ma], B = [LP + mb, S + xoe], giua = (x) => (r + x) / 2 + 0.3;
  if (!kin) {
    toi("M", A); if (Math.abs(xoe) > 0.02) toi("q", [S, giua(A[1])], [S, r]); else toi("l", [S, r]);
    than(); if (Math.abs(xoe) > 0.02) toi("q", [giua(B[0]), S], B); else toi("l", B);
    if (i) { toi("l", [B[0], N + xoe]); toi("l", [N - n.a, N]); }
  } else { toi("M", [S, r]); than(); const x = Math.abs(phong) < 0.02; if (x) toi("l", [S - n.a, S]); else toi("c", ...day(r, S - n.a).map(([, v], j) => [[r + (S - n.a - r) / 3, S - n.a - (S - n.a - r) / 3, S - n.a][j], S - v])); }
  if (kieu !== "vien") {
    toi("c", [N - n.a + n.p, N], [N - n.m - n.q * CHEO, N - n.m + n.q * CHEO], [N - n.m, N - n.m]); toi("c", [N - n.m + n.q * CHEO, N - n.m - n.q * CHEO], [N, N - n.a + n.p], [N, N - n.a]);
    if (i) toi("l", [N + xoe, A[1]]); else if (Math.abs(phong) >= 0.02) { const l = (S - n.a - r) / 3, t = phong / 0.75; toi("c", [S + t, S - n.a - l], [S + t, r + l], [S, r]); }
    o += "Z";
  }
  return o;
};
/** mem: mốc như MEM; hop: kênh của cả hộp { o, tx, ty, r, sx, sy }; ten, tenDuo: mốc của tenManh (tenDuo cho Fill Duo bản -2, mặc định như ten); tam: gốc nghiêng của mũi tên cách đỉnh mũi về phía đuôi. */
export const hopMem = (dur, H, { mem, hop, ten, tenDuo = ten, tam = 0, root }, sai = 0.5, yen = 0.14) => {
  for (const k in mem) if (!MEM.includes(k)) throw Error(`không có mốc "${k}"`);
  const F = MEM.map((k) => (mem[k] ? doc("tx", mem[k], dur) : () => 0)), up = hop ? { up: "hop" } : {};
  // Hai bộ nấc: "n" cho nét và mảng Outline Duo, "k" cho mảng kín Fill Duo, mỗi bộ chỉ đổi khi kênh của nó đổi nên ít nấc.
  const gom = (dau, kenh) => { const Z = gomNac(dur, (t) => MEM.map((k, i) => (kenh.includes(k) ? F[i](t) : 0)), MEM.map(() => 0), (p, q) => Math.max(...p.map((x, i) => Math.abs(x - q[i]))), dau, sai, yen); return { nac: Z.nac, parts: Object.fromEntries(Object.entries(Z.parts).map(([k, v]) => [k, gon({ ...v, ...up })])) }; };
  const Z = gom("n", MEM.slice(0, 5)), Y = gom("k", ["lom", "phong", "gan"]), T = tenManh(dur, H.ten, ten, tam);
  const duo = H.tenDuo ? Object.entries(tenManh(dur, H.tenDuo, tenDuo, tam)).filter(([k]) => k !== "yen").map(([k, v]) => ["f" + k, v.up ? { ...v, up: "f" + v.up } : v]) : [];
  return { nac: [Z.nac, Y.nac], spec: spec(dur, { ...(root ? { root } : {}), yen: yenNghi(dur), ...(hop ? { hop: gon(hop) } : {}), ...Z.parts, ...Y.parts, ...T, ...Object.fromEntries(duo) }, { tron: true }) };
};
const veTen = (M, c, k = "") => {
  const [dx, dy] = M.huong, w = M.canh * CHEO, p = (f, v) => `${so(M.mui[0] + f * dx - v * dy)} ${so(M.mui[1] + f * dy + v * dx)}`, m = p(0, 0);
  // Cánh gần như ngang, dọc: thêm một tấm trong suốt rộng hơn để Chromium không vẽ mép nghiêng thành bậc thang.
  const canh = (n, v) => `<g data-part="${k + n}" ${AN}>${net("x", `M${m}L${p(-w, v)}`, c).replace('data-part="x" ', "")}<path fill="currentColor" fill-opacity="0" d="M-2-2H26V26H-2Z"/></g>`;
  return net("yen", `M${p(-w, -w)}L${m}L${p(-w, w)}M${m}L${p(-M.dai, 0)}`, c) + net(k + "tl", `M${m}L${p(-M.toi, 0)}`, c, AN) + canh("ct", -w) + canh("cp", w);
};
export const veHop = (H, [nac, nacK]) => {
  const Y = [0, 0, 0, 0, 0, 0], ten = (c) => veTen(H.ten, c), vien = net("ny", hinh(H, H.hop, Y, "vien")) + netNac(nac, "n", (v) => hinh(H, H.hop, v, "vien"));
  const lop = (kieu, D, mo_, nac, k) => `<g data-lop="" data-color="color-2" style="fill:var(--hi-c2,currentColor)" opacity="${mo_}"><path data-part="${k}y" d="${hinh(H, D, Y, kieu)}"/>${nac.map((v, i) => `<path data-part="${k}${i}" d="${hinh(H, D, v, kieu, kieu === "nen" ? 1 : 2)}" ${AN}/>`).join("")}</g>`;
  return { outline: vien + ten(2), "outline-duo": lop("nen", H.hop, ".3", nac, "n") + vien + ten(1), fill: vien + ten(2), "fill-duo": lop("khoi", H.khoi, ".4", nacK, "k") + (H.tenDuo ? veTen(H.tenDuo, 1, "f") : ten(1)) };
};
/** Tên bộ phận để đo khe. */
export const BP = { ten: "tl,ct,cp", hop: ["ny", ...Array.from({ length: 40 }, (_, i) => "n" + i)].join(",") };
// ===== share-up-left =====
export const H = hinhShare(-1);
// Hai mép đi chung một dãy mốc (và các kênh khác là dãy đó nhân hệ số khi được): đi, về qua cùng những nấc ấy nên dữ liệu nhẹ.
const DUR = 1000, MEP = "50L 0, 150S 2.2, 166.667L 2.2, 250S -1.6, 416.667L -1.6, 500S 2.2, 516.667L 2.2, 566.667O 1, 733.333L 1, 883.333S 0";
const B = hopMem(DUR, H, {
  ten: {
    mui: "133.333S -5.6, 200L -5.6, 300O -1, 400L -1, 466.667S -6, 533.333L -6, 633.333O 3.3, 733.333L 3.3, 883.333S -.3, 966.667S 0",
    duoi: "133.333S -4, 200L -4, 300O -1.4, 400L -1.4, 466.667S -4.4, 533.333L -4.4, 650O 3.5, 733.333L 3.5, 883.333S -.3, 966.667S 0",
    nghieng: "200L 0, 283.333S -7, 316.667L -7, 383.333S 7, 400L 7, 466.667S 0", cup: "133.333S 8, 183.333L 8, 266.667S 0, 400L 0, 466.667S 10, 533.333L 10, 616.667O 0",
  }, tam: 11,
  mem: { ma: MEP, mb: MEP, xoe: "533.333L 0, 600O .8, 733.333L .8, 883.333S 0", gan: nhan(MEP, 0.5) },
});
export default {
  y: "Chuột thò đầu khỏi hang: mũi tên rụt sâu vào hộp, miệng hang khép nhỏ lại, ló đầu ra ngó sang hai bên, giật mình rụt vào lần nữa rồi lao vút ra góc, hai mép hang bị hất bật ra",
  spec: B.spec, ve: veHop(H, B.nac),
};
