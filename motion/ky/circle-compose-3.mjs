import { spec, track, net, mang, mo, AN } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
import { uon, mau, cham } from "./feather-2-plus.mjs";
import { cungHo } from "./circle-compose.mjs";
import { DU, mauDuong, netNe, theo, yenDong } from "./chats.mjs";
const DO = 180 / Math.PI, C2 = Math.SQRT1_2, n3 = (v) => +v.toFixed(3);
// Lông vũ dùng chung với compose-3. u: khoảng cách từ ngòi dọc trục lông (45 độ). Lông cắt ngang ở ba khớp nằm trên trục, uốn bằng uon của feather-2-plus.
const NGOI = [8.3333, 15.6667], CAT = [6, 10.6, 14.2], U = ([x, y]) => (x - NGOI[0] + NGOI[1] - y) * C2, doanCua = (p) => CAT.filter((c) => U(p) >= c).length;
const SONG = [NGOI, NGOI, [9.7333, 3.3773], [21.6667, 2.3333]], MEP = [[21.6667, 2.3333], [21.0693, 3.3747], [21.0547, 5.112], [20.6573, 6.856]], MEP2 = [[20.6573, 6.856], [20.0987, 9], [18.1667, 9.2667], [15.8, 9.2667]];
const diem = (P, t) => [0, 1].map((k) => (1 - t) ** 3 * P[0][k] + 3 * (1 - t) ** 2 * t * P[1][k] + 3 * (1 - t) * t * t * P[2][k] + t ** 3 * P[3][k]);
const chat = (P, t) => { const l = (u, v) => [u[0] + (v[0] - u[0]) * t, u[1] + (v[1] - u[1]) * t], [p, q, r, s] = P, a = l(p, q), b = l(q, r), c = l(r, s), d = l(a, b), e = l(b, c), f = l(d, e); return [[p, a, d, f], [f, e, c, s]]; };
const khuc = (P, a, b) => { const K = chat(chat(P, b)[0], a / b)[1]; return `M${K[0].map(n3).join(" ")}C${K.slice(1).map((p) => p.map(n3).join(" ")).join(" ")}`; };
// Cắt một đường cong thành các mẩu ở đúng chỗ khớp; mỗi mẩu nhớ hai đầu và đoạn lông mà đầu ấy đi theo (đầu nằm trên khớp đi theo trung bình hai đoạn).
const cat = (ten, P) => {
  const T = [[0, doanCua(P[0])]], N = 400;
  for (let i = 1; i <= N; i++) { const a = U(diem(P, (i - 1) / N)), b = U(diem(P, i / N)); CAT.forEach((c, j) => { if (a < c !== b < c && i > 0.1 * N && i < 0.9 * N) T.push([i / N, j + 0.5]); }); }
  T.push([1, doanCua(P[3])]);
  return T.slice(1).map(([b, sb], i) => { const [a, sa] = T[i]; return { ten: `${ten}${i}`, d: khuc(P, a, b), A: diem(P, a), sa, B: diem(P, b), sb }; });
};
// Mảng tô cắt thành từng khoanh giữa hai khớp, mỗi khoanh gối 2,1 xuống khoanh dưới để uốn không hở, kể cả ở 16 px; ở khớp giữa phần gối dừng trước khe giữa hai tơ (cách trục 1,2), kẻo khi uốn đầu tơ tách đôi.
const V = ([x, y]) => (x - NGOI[0] + y - NGOI[1]) * C2;
const nua = (Q, f) => Q.flatMap((p, i) => { const q = Q[(i + 1) % Q.length], a = f(p), b = f(q), k = a / (a - b); return [...(a >= 0 ? [p] : []), ...(a >= 0 !== b >= 0 ? [[p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k]] : [])]; });
const khoanh = (d) => { const P = mauDuong(d, 0.7), vong = (Q) => (Q.length > 2 ? `M${Q.map((p) => p.map(n3).join(" ")).join("L")}Z` : ""), lat = (a, b) => nua(nua(P, (p) => U(p) - a), (p) => b - U(p)); return Array.from({ length: CAT.length + 1 }, (_, j) => vong(lat(CAT[j - 1] ?? -9, CAT[j] ?? 99)) + (j ? vong(nua(lat(CAT[j - 1] - 2.1, CAT[j - 1] + 0.3), (p) => (j === 2 ? 1.2 : 9) - V(p))) : "")); };
export const LONGF = "M22.5607 2.8035C22.7325 2.48 22.7137 2.0885 22.5117 1.7829C22.3097 1.4773 21.9568 1.3066 21.5919 1.338C15.4583 1.8657 11.9003 5.1921 9.8915 8.4908C7.9048 11.7533 7.4201 14.9985 7.3441 15.5197C7.2644 16.0663 7.6428 16.5739 8.1893 16.6536C8.7358 16.7332 9.2435 16.3548 9.3231 15.8083C9.3588 15.5639 9.5115 14.5396 9.9506 13.1738C10.2239 13.2183 10.497 13.2654 10.7702 13.3124C11.3212 13.4073 11.8724 13.5023 12.4263 13.5765C14.1012 13.8007 15.8799 13.7679 17.3457 13.0829C18.0391 12.759 18.6352 12.3018 19.1067 11.7038C17.6393 11.4924 16.3783 10.7424 15.8003 10.2639C16.8363 10.2639 17.9197 10.2185 18.8723 9.9322C19.4451 9.7601 19.9671 9.4981 20.4031 9.1282C20.9679 8.6488 21.3931 7.9884 21.6224 7.1078C21.7869 6.4759 21.8747 5.819 21.9772 5.1749C22.0141 4.9426 22.0492 4.7219 22.0844 4.518C22.2181 3.7428 22.3548 3.1912 22.5607 2.8035Z";
const VIEN = mauDuong(LONGF, 0.6).filter((p) => U(p) > 4); // bỏ phần ngòi: ngòi ở trong lòng, không mở miệng vòng hay miệng ô
// Bỏ bớt mốc của kênh tính sẵn từng khung (nhiều mẩu nhân nhiều mốc thì máy chậm khựng lúc bắt đầu): chỉ giữ mốc lệch quá sai số mắt thấy được.
const SAI = { r: 0.3, k: 1.5, tx: 0.03, ty: 0.03, s: 0.003, sx: 0.02, sy: 0.02, d: 0.0008 };
export const thua = (parts) => Object.fromEntries(Object.entries(parts).map(([ten, p]) => [ten, Object.fromEntries(Object.entries(p).map(([q, v]) => {
  const m = SAI[q] && v.split(",").map((x) => x.trim().split("L ").map(Number));
  if (!m || m.length < 4 || m.flat().some(Number.isNaN)) return [q, v];
  if (m.every(([, u]) => Math.abs(u - (q[0] === "s" ? 1 : 0)) < SAI[q])) return [];
  const giu = new Set([0, m.length - 1]), chia = (a, b) => { let x = ten === "long" && q === "r" ? 0.15 : SAI[q], k = 0; for (let i = a + 1; i < b; i++) { const d = Math.abs(m[i][1] - m[a][1] - ((m[b][1] - m[a][1]) * (m[i][0] - m[a][0])) / (m[b][0] - m[a][0])); if (d > x) { x = d; k = i; } } if (k) { giu.add(k); chia(a, k); chia(k, b); } };
  chia(0, m.length - 1);
  return [q, m.filter((_, i) => giu.has(i)).map(([t, u]) => `${t}L ${u}`).join(", ")];
}).filter((x) => x.length))]));
/** Chiếc lông: tua là đường mép dưới [4 điểm], nhat là lòng lông của Outline Duo, dac là hình đặc của Fill Duo. ve: bốn cách vẽ; dong(dur, long, khop): long là chuyển động của cả chiếc, khop là góc uốn của ngòi rồi ba khớp; vat(t): đường viền lông lúc t cho netNe. */
export const longVu = (tua, nhat, dac = LONGF) => {
  const than = [...cat("s", SONG), ...cat("m", MEP), ...cat("n", MEP2)], nets = [...than, ...cat("t", tua)];
  const kin = [...than, ...cat("k", chat(tua, 0.6)[1]), ...cat("x", [tua[3], [tua[3][0] - 1, tua[3][1] - 0.1], [11, 12.33], [9.9, 12.15]])];
  const P2 = (p) => p.map(n3).join(" "), noi = (...a) => khuc(...a).replace(/^M[^C]*/, "");
  // Lòng lông bản đặc: mép là đường giữa nét, để các mẩu nét che kín chỗ uốn; riêng khe giữa hai tơ giữ mép thật.
  const LOI = `M21.6667 2.3333${noi(MEP, 0, 1)}${noi(MEP2, 0, 1)}L15.8003 10.2639C16.3783 10.7424 17.6393 11.4924 19.1067 11.7038C18.6352 12.3018 18.0391 12.759 17.3457 13.0829L16.43 13.4L${P2(diem(tua, 0.6))}${noi(tua, 0.6, 1)}L9.9 12.15L${P2(diem(SONG, 0.38))}${noi(SONG, 0.38, 1)}`;
  const goc = (c) => [tua, [...SONG, ...MEP.slice(1), ...MEP2.slice(1)]].map(([a, ...q]) => net("lyen", `M${P2(a)}C${q.map(P2).join(" ")}`, c)).join("");
  // Mỗi mẩu nét là một nhóm (ít lớp cho trình duyệt): mẩu nét, chấm lót ở chỗ nối, đầu tròn ở ngòi, ngọn và hai đầu tơ.
  const dongNet = (ds, c, w = 2) => ds.map((m, i) => `<g data-part="${m.ten}" ${AN}>${mau(m.ten, m.d, c, w) + cham(m.ten, `M${P2(m.A)}`, c, /^[smt]0/.test(m.ten) ? w * 0.375 : 0.71) + (/^[ntk]/.test(m.ten) && ds[i + 1]?.ten[0] !== m.ten[0] ? cham(m.ten, `M${P2(m.B)}`, c, w * 0.375) : "")}</g>`.replace(/(?<=<path[^>]*) data-part="[^"]*"/g, "")).join("");
  const tam = (d, c) => khoanh(d).map((q, j) => mang(`g${j}`, q, c, AN)).join(""), dacVe = (d, c) => mang("lyen", d, c) + tam(LOI, c) + dongNet(kin, c, 1.95);
  return {
    ve: { outline: goc(2) + dongNet(nets, 2), "outline-duo": goc(1) + dongNet(nets, 1), nhat: mo(0.3, mang("lyen", nhat, 2), tam(nhat, 2)), fill: dacVe(LONGF, 2), "fill-duo": dacVe(dac, 1) },
    dong: (dur, long, khop) => {
      const op = yenDong(dur), { doan, mep } = uon(dur, [[...NGOI, khop[0]], ...CAT.map((u, j) => [NGOI[0] + u * C2, NGOI[1] - u * C2, khop[j + 1]])]), f = (p) => ({ ...p, up: "long", op: op.dong });
      const L = theo(dur, long), G = doan.map((p) => theo(dur, p)), nho = new Map();
      return {
        parts: { long, lyen: { o: NGOI.join(" "), up: "long", op: op.yen }, ...Object.fromEntries(doan.map((p, j) => [`g${j}`, f(p)])), ...Object.fromEntries([...nets, ...kin].map((m) => [m.ten, f(mep(m.A, m.sa, m.B, m.sb))])) },
        vat: (t) => { if (!nho.has(t)) { const l = L(t), g = G.map((f) => f(t)); nho.set(t, VIEN.map((p) => l(g[doanCua(p)](p)))); } return nho.get(t); },
      };
    },
  };
};
/** Góc uốn của ngòi và ba khớp: cùng một dãy mốc, khớp sau trễ thêm tre ms và nhân theo he. */
export const uonTre = (moc, tre, he) => he.map((h, j) => moc.map(([t, c, v]) => `${t + tre * j}${c} ${n3(v * h)}`).join(", "));
const VONG = "M21.5635 13.4176C20.8776 18.0843 16.8571 21.6667 12 21.6667C6.6613 21.6667 2.3333 17.3387 2.3333 12C2.3333 6.9097 6.268 2.7381 11.2619 2.3611";
const VONGF = "M12.259 2.2858C12.3006 2.8365 11.8879 3.3167 11.3372 3.3583C6.8609 3.6962 3.3333 7.4368 3.3333 12C3.3333 16.7864 7.2136 20.6667 12 20.6667C16.3537 20.6667 19.9593 17.4552 20.5741 13.2722C20.6544 12.7258 21.1624 12.3479 21.7089 12.4283C22.2553 12.5086 22.6332 13.0166 22.5528 13.5631C21.7959 18.7133 17.3604 22.6667 12 22.6667C6.1091 22.6667 1.3333 17.8909 1.3333 12C1.3333 6.3827 5.6751 1.7801 11.1866 1.3639C11.7373 1.3223 12.2174 1.7351 12.259 2.2858Z";
const DIA = "M12 1.3333C6.1091 1.3333 1.3333 6.1089 1.3333 12S6.1091 22.6667 12 22.6667S22.6667 17.8911 22.6667 12S17.8909 1.3333 12 1.3333Z";
const TREN = cungHo(236, 20), DUOI = cungHo(236, 236 + 262);
const LONG = longVu([[19.2387, 8.7133], [18.806, 12.0779], [16.212, 12.8957], [13.3031, 12.6676]], "M21.6667 2.3333C14.2567 2.8357 10.5621 8.7177 9.641 11.5959C10.3656 12.1372 12.5664 13.0839 15.5737 12.5402C18.5809 11.9965 19.3312 9.743 19.3304 8.6842C21.6087 7.2833 20.5048 5.1183 21.6667 2.3333Z");
/** Lông quét quanh tâm vòng: quet là dãy mốc góc (độ, âm là ngược chiều kim đồng hồ), xa(goc): đẩy lông dọc trục ra mấy đơn vị, co(goc): độ co, goc là hướng thật của ngọn (kể cả phần uốn); vong: chuyển động của vòng. Miệng vòng luôn chạy theo lông: đầu nét phía trước rút, đầu phía sau mọc theo. */
export const quet = (dur, { goc, xa, co = () => 1, khop, vong, khe = 1.4 }) => {
  const T = track("r", goc, dur), K = khop.map((k) => track("r", k, dur)), op = yenDong(dur);
  const long = khung(dur, "12 12", undefined, (t) => { const r = tai(T, t), g = (45 - r) / DO, n = r + CAT.reduce((m, u, j) => m + tai(K[j + 1], t) * (1 - u / 18.86), 0), x = xa(n); return { tx: x * Math.cos(g), ty: -x * Math.sin(g), r, s: co(n) }; });
  const { parts, vat } = LONG.dong(dur, long, khop), V = theo(dur, vong);
  const canh = (d, dau) => { const { kenh } = netNe(dur, { d, dau, M: V, vat, day: 0, khe, v: 3 }); return { ...khung(dur, vong.o, "vong", (t) => ({ d: kenh(t) })), op: op.dong }; };
  return thua({ ...parts, vong, yen: { o: vong.o, up: "vong", op: op.yen }, tren: canh(TREN, [11.2619, 2.3611]), duoi: canh(DUOI, [21.5635, 13.4176]) });
};
const veVong = (yen = net("yen", VONG)) => yen + net("tren", TREN + DU, 1, AN) + net("duoi", DUOI + DU, 1, AN);
const DUR = 940, eo = (r) => Math.sin((Math.min(84, Math.max(0, -r)) / 84) * Math.PI) ** 0.8;
export default {
  y: "Chiếc lông vũ quét một đường cong dọc theo vòng từ góc phải sang góc trái, ngọn cong lại vì trễ, miệng vòng mở ra trước ngọn lông và khép lại sau lưng nó, rồi lông phẩy ngược về, ngọn vẩy thêm một cái",
  spec: spec(DUR, quet(DUR, {
    goc: "120S 6, 405G -84, 440L -84, 700G 4, 860G 0",
    // Ngang đỉnh vòng thì khung hẹp hơn ở góc: lông lùi dọc trục và co nhẹ vừa đủ, sang tới góc trái lại vươn hết cỡ.
    xa: (r) => -2.05 * eo(r), co: (r) => 1 - 0.09 * eo(r),
    khop: uonTre([[90, "S", -0.8], [260, "G", 3.4], [440, "G", -2.6], [600, "G", -3], [760, "G", 1.6], [870, "G", 0]], 12, [0, 1.6, 1.8, 1.9]),
    vong: { o: "12 12", tx: "250L 0, 420O -.7, 460L -.7, 700G .4, 860G 0", ty: "250L 0, 420O .2, 460L .2, 700G 0" },
  }), { tron: true }),
  ve: {
    outline: veVong() + LONG.ve.outline,
    "outline-duo": LONG.ve.nhat + veVong() + LONG.ve["outline-duo"],
    fill: veVong(mang("yen", VONGF)) + LONG.ve.fill,
    "fill-duo": mang("vong", DIA, 2, 'opacity=".4"') + LONG.ve["fill-duo"],
  },
};
