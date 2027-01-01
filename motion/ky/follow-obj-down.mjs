import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { tenKeo, veTen } from "./arrow-diagonal-in.mjs";
import { doi } from "./focus.mjs";
import { doc as docMoc } from "../ky-td/_td.mjs";
// ===== Dùng chung cho follow-obj-* và move-obj-* (trừ move-obj-down-2, move-obj-up-2 có khung đứt) =====
//   HÌNH   const H = hinhTheo(huong, di): huong là hướng mũi chỉ [x, y], mỗi số -1, 0, 1 ([0, 1] xuống, [-1, 1] xuống trái...); di: true là move-obj-*, mặc định là follow-obj-*.
//          H = { ten: hình mũi tên cho tenKeo, h: vector hướng dài 1, vat: { tam, dai, day, bo } }. Hướng thẳng thì vật là tấm dài 16,67 dày 4, nằm vuông góc hướng mũi; hướng chéo thì là ô vuông 7,33.
//   TÊN    tenKeo(DUR, H.ten, { mui, duoi, lech, cup, nghieng }) của arrow-diagonal-in.mjs.
//   VẬT    vatTheo(DUR, H, moc): doc (đi dọc hướng mũi, dương là theo mũi), ngang (dạt sang bên phải của hướng mũi), r (xoay quanh tâm vật, độ), sx, sy (chỉ dùng cho ô vuông, nhẹ thôi vì nét co theo),
//          cong (chỉ tấm): hai đầu tấm vểnh ngược chiều mũi chừng ấy đơn vị, giữa tấm đứng yên; âm là oằn theo chiều mũi. Dùng từ -3 tới 5. Nên cho về 0 sớm (khoảng 78% lượt) để tấm liền lại thành hình nghỉ.
//          Tấm cong là một bộ hình vẽ sẵn, mỗi hình một độ cong, thay nhau từng khung hình (`nacHinh`, đổi ở chỗ không trùng khung hình nào của màn 60, 120, 144 Hz): mỗi hình là một đường liền bằng cung tròn nên bề dày luôn đúng, không có chỗ nối.
//          (Bản cũ ghép 8 khúc bị gợn như chuỗi hạt: mép các khúc chồng nhau làm điểm ảnh ở mép đậm gấp đôi, tấm càng thẳng càng rõ.)
//   VẼ     ve: veTheo(H, { cong: [DUR, mốc cong] }), đúng mốc đã đưa cho vatTheo; không cong thì bỏ. Nhớ { tron: true }. om(DUR, tên, vật) của follow-obj-down trả sẵn cả { spec, ve }.
//   Khe lúc nghỉ từ mũi tới vật (mép tới mép): follow thẳng 2. Muốn đọc ra chạm thì lúc chạm khe 0,2 đến 0,5: follow thẳng là mui đi trước doc 1,5 đến 1,8.
const so = (n) => +n.toFixed(4), so2 = (n) => +n.toFixed(2);
export const hinhTheo = ([a, b], di = false) => {
  if (!a || !b) {
    const P = (v, u = 0) => [so(12 + a * v - b * u), so(12 + b * v + a * u)], [c, d, t] = di ? [9, -1, -7] : [0.3333, -9.6667, 6.3333];
    return { h: [a, b], ten: { chop: P(c), canh: [P(c - 4.3333, 4.3333), P(c - 4.3333, -4.3333)], duoi: P(d) }, vat: { tam: P(t), dai: 16.6667, day: 4, bo: 1.3333 } };
  }
  const Q = (u, v) => [so(12 + a * u), so(12 + b * v)], [c, t] = di ? [8.3333, -4.6667] : [-1.6667, 4.6667];
  return { h: [a * Math.SQRT1_2, b * Math.SQRT1_2], ten: { chop: Q(c, c), canh: [Q(c - 6.0133, c), Q(c, c - 6.0133)], duoi: Q(c - 6.6667, c - 6.6667) }, vat: { tam: Q(t, t), dai: 7.3333, day: 7.3333, bo: 1.3333 } };
};
/** Hình vẽ sẵn thay nhau từng khung hình. chon(ms) trả về [tên, dữ liệu]; tranh: các mốc của bộ phận mang nó (`up`). Trả về [[tên, dữ liệu, op]...], mọi hình ghép lại không khung nào trống.
 *  Bộ đọc mốc bỏ mốc cách mốc trước dưới 0,5 ms nên không đổi tức thì được: mỗi lần đổi vẫn mất DOI ms (hình mới hiện đủ rồi hình cũ mới tắt).
 *  Vì vậy quãng đổi được đặt ở chỗ cách mọi khung hình của màn 60, 120 và 144 Hz hơn 1 ms: khung nào cũng chỉ thấy đúng một hình. */
const DOI = 1.6, GAN = 0.56;
export const nacHinh = (dur, chon, tranh = []) => {
  const F = 1000 / 60, g = dur / Math.round(dur * 0.06), M = new Map();
  const xa = (t) => Math.min(...[60, 120, 144].map((h) => { const q = 1000 / h, d = t - Math.floor(t / q) * q; return Math.min(d, q - d - DOI); }));
  const sat = (t) => [0, 0.6, 1, DOI].some((k) => { const d = t + k, e = d - Math.floor(d / g + 1e-6) * g; return e < GAN || tranh.some((m) => d - m > 1e-6 && d - m < GAN); });
  const cho = (i) => { let tot = null, x = 0; for (let t = (i - 1) * F; t < i * F; t += 0.05) if (!sat(t) && xa(t) > x) { x = xa(t); tot = t; } if (x < 1) throw Error(`không có chỗ đổi hình ở ${i * F} ms`); return +tot.toFixed(2); };
  let cu = null;
  for (let i = 0; i * F < dur; i++) {
    const [k, v] = chon(i * F);
    if (k === cu) continue;
    const t = i ? cho(i) : 0;
    if (cu) M.get(cu).luc.at(-1)[1] = t;
    if (!M.has(k)) M.set(k, { v, luc: [] });
    M.get(k).luc.push([t, dur]); cu = k;
  }
  // 0,6 ms mờ dần; `track` tự để phần sắp ẩn ở lại thêm 1 ms.
  const s = (t) => `${t.toFixed(2)}L 0, ${(t + 0.6).toFixed(2)}L 1`, e = (t) => `${t.toFixed(2)}L 1, ${(t + 0.6).toFixed(2)}L 0`;
  return [...M].map(([k, { v, luc }]) => [k, v, (luc[0][0] ? "0L 0, " : "") + luc.map(([x, y]) => `${x ? s(x) : "0L 1"}${y < dur ? `, ${e(y)}` : ""}`).join(", ")]);
};
/** Các độ cong tấm đi qua: [[tên, độ cong, op]...], mỗi khung hình một độ cong làm tròn 0,1 (cong nhiều thì 0,2); độ cong 0 là hình nghỉ "vyen". */
const nac = (dur, cong, tranh) => {
  const f = docMoc("tx", cong, dur);
  return nacHinh(dur, (t) => { const v = f(t), c = Math.abs(v) < 1 ? Math.round(v * 10) / 10 : Math.round(v * 5) / 5; return [c ? `k${c < 0 ? "m" : ""}${Math.round(Math.abs(c) * 10)}` : "vyen", c]; }, tranh);
};
const lucMoc = (...m) => m.filter(Boolean).flatMap((s) => s.split(",").map((x) => parseFloat(x)));
export const vatTheo = (dur, H, { doc, ngang, cong, ...them }) => {
  const [a, b] = H.h, V = H.vat, o = V.tam.join(" "), gon = (k, m, v) => (m && Math.abs(v) > 1e-6 ? { [k]: doi(m, (x) => x * v) } : {});
  const vat = { o, ...gon("tx", doc, a), ...gon("ty", doc, b), ...gon("tx2", ngang, -b), ...gon("ty2", ngang, a), ...them };
  if (!cong) return { vat };
  return { vat, ...Object.fromEntries(nac(dur, cong, lucMoc(doc, ngang, ...Object.values(them))).map(([k, , op]) => [k, { o, up: "vat", op }])) };
};
/** Vật ở một kiểu vẽ. ve(tên, d, them) là hàm vẽ; no: nở ra mỗi phía (bản tô 1). */
export const veVat = (H, ve, { cong, no = 0 } = {}) => {
  const V = H.vat, R = V.dai / 2 + no, D = V.day / 2 + no, B = V.bo + no, k = B * 0.4477, thang = Math.abs(H.h[0] * H.h[1]) < 1e-6, [a, b] = thang ? H.h : [0, 1];
  const P = (u, v) => `${so(V.tam[0] + b * u + a * v)} ${so(V.tam[1] - a * u + b * v)}`;
  const kin = `M${P(B - R, -D)}L${P(R - B, -D)}C${P(R - k, -D)} ${P(R, k - D)} ${P(R, B - D)}L${P(R, D - B)}C${P(R, D - k)} ${P(R - k, D)} ${P(R - B, D)}L${P(B - R, D)}C${P(k - R, D)} ${P(-R, D - k)} ${P(-R, D - B)}L${P(-R, B - D)}C${P(-R, k - D)} ${P(k - R, -D)} ${P(B - R, -D)}Z`;
  if (!cong) return ve("vat", kin);
  // Uốn thành cung tròn, chiều dài tim tấm giữ nguyên: nửa tấm L0 quay góc g thì đầu tấm vểnh L0 * (1 - cos g) / g.
  const L0 = V.dai / 2, uon = (c) => {
    let x = 0, y = 2; for (let i = 0; i < 40; i++) { const m = (x + y) / 2; if ((L0 * (1 - Math.cos(m))) / m < Math.abs(c)) x = m; else y = m; }
    const r = (L0 / x) * Math.sign(c), q = (u, n, lui = 0) => { const g = u / r - lui / (r + n), m = r + n, [X, Y] = [Math.sin(g) * m, m * Math.cos(g) - r]; return `${so2(V.tam[0] + b * X + a * Y)} ${so2(V.tam[1] - a * X + b * Y)}`; };
    const A = (R, s, den) => `A${so2(Math.abs(R))} ${so2(Math.abs(R))} 0 0 ${s} ${den}`, s = c > 0 ? 0 : 1;
    return `M${q(-R, -D, -B)}${A(r - D, s, q(R, -D, B))}${A(B, 1, q(R, B - D))}L${q(R, D - B)}${A(B, 1, q(R, D, B))}${A(r + D, 1 - s, q(-R, D, -B))}${A(B, 1, q(-R, D - B))}L${q(-R, B - D)}${A(B, 1, q(-R, -D, -B))}Z`;
  };
  return ve("vyen", kin) + nac(...cong).filter((m) => m[1]).map(([k, c]) => ve(k, uon(c), AN)).join("");
};
export const veTheo = (H, { cong } = {}) => {
  const nv = veVat(H, (p, d, t) => net(p, d, 1, t), { cong }), to = (c) => veVat(H, (p, d, t) => mang(p, d, c, t), { cong, no: 1 });
  return {
    outline: nv + veTen(H.ten, 2), "outline-duo": mo(0.3, veVat(H, (p, d, t) => mang(p, d, 2, t), { cong })) + nv + veTen(H.ten, 1),
    fill: to(1) + veTen(H.ten, 2), "fill-duo": mo(0.4, to(2)) + veTen(H.ten, 1),
  };
};
// ===== follow-obj-down =====
export const H = hinhTheo([0, 1]);
export const om = (dur, ten, vat) => ({ spec: spec(dur, { ...tenKeo(dur, H.ten, ten), ...vatTheo(dur, H, vat) }, { tron: true }), ve: veTheo(H, { cong: [dur, vat.cong] }) });
const DUR = 900;
export default {
  y: "Mũi tên nhón lên rồi thả mình rơi xuống tấm đệm, giữa đệm lún theo mũi, hai đầu đệm vểnh cong lên ôm lấy mũi tên như hai cánh tay, rồi đệm duỗi phắt ra hất mũi tên bật lên, cả hai về chỗ",
  ...om(DUR, {
    mui: "130S -.9, 155L -.9, 270F 1.7, 345O 2.75, 430L 2.75, 560O -1, 730S .3, 850S 0", duoi: "130S -.8, 160L -.8, 280F 1.6, 375O 3.9, 430L 3.9, 555O -1, 740S .3, 860S 0", cup: "155L 0, 255S 6, 350O 3, 430L 3, 560S 5, 720S 0",
  }, { doc: "270L 0, 345O 1.15, 430L 1.15, 545O -.4, 700S 0", cong: "270L 0, 415O 3.6, 440L 3.6, 575S -1.2, 700S 0" }),
};
