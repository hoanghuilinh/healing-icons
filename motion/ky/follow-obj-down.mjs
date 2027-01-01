import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { tenKeo, veTen } from "./arrow-diagonal-in.mjs";
import { doi } from "./focus.mjs";
// ===== Dùng chung cho follow-obj-* và move-obj-* (trừ move-obj-down-2, move-obj-up-2 có khung đứt) =====
//   HÌNH   const H = hinhTheo(huong, di): huong là hướng mũi chỉ [x, y], mỗi số -1, 0, 1 ([0, 1] xuống, [-1, 1] xuống trái...); di: true là move-obj-*, mặc định là follow-obj-*.
//          H = { ten: hình mũi tên cho tenKeo, h: vector hướng dài 1, vat: { tam, dai, day, bo } }. Hướng thẳng thì vật là tấm dài 16,67 dày 4, nằm vuông góc hướng mũi; hướng chéo thì là ô vuông 7,33.
//   TÊN    tenKeo(DUR, H.ten, { mui, duoi, lech, cup, nghieng }) của arrow-diagonal-in.mjs.
//   VẬT    vatTheo(DUR, H, moc): doc (đi dọc hướng mũi, dương là theo mũi), ngang (dạt sang bên phải của hướng mũi), r (xoay quanh tâm vật, độ), sx, sy (chỉ dùng cho ô vuông, nhẹ thôi vì nét co theo),
//          cong (chỉ tấm): hai đầu tấm vểnh ngược chiều mũi chừng ấy đơn vị, giữa tấm đứng yên; âm là oằn theo chiều mũi. Tấm uốn bằng 8 khúc giữ nguyên bề dày và chiều dài. Dùng từ -3 tới 7.
//   VẼ     ve: veTheo(H, { cong: true khi có mốc cong }). Nhớ { tron: true }.
//   Khe lúc nghỉ từ mũi tới vật (mép tới mép): follow thẳng 2. Muốn đọc ra chạm thì lúc chạm khe 0,2 đến 0,5: follow thẳng là mui đi trước doc 1,5 đến 1,8.
const so = (n) => +n.toFixed(4), KHUC = 8;
export const hinhTheo = ([a, b], di = false) => {
  if (!a || !b) {
    const P = (v, u = 0) => [so(12 + a * v - b * u), so(12 + b * v + a * u)], [c, d, t] = di ? [9, -1, -7] : [0.3333, -9.6667, 6.3333];
    return { h: [a, b], ten: { chop: P(c), canh: [P(c - 4.3333, 4.3333), P(c - 4.3333, -4.3333)], duoi: P(d) }, vat: { tam: P(t), dai: 16.6667, day: 4, bo: 1.3333 } };
  }
  const Q = (u, v) => [so(12 + a * u), so(12 + b * v)], [c, t] = di ? [8.3333, -4.6667] : [-1.6667, 4.6667];
  return { h: [a * Math.SQRT1_2, b * Math.SQRT1_2], ten: { chop: Q(c, c), canh: [Q(c - 6.0133, c), Q(c, c - 6.0133)], duoi: Q(c - 6.6667, c - 6.6667) }, vat: { tam: Q(t, t), dai: 7.3333, day: 7.3333, bo: 1.3333 } };
};
/** Chỗ của khúc i khi hai đầu tấm vểnh c: [dọc tấm, theo hướng mũi, góc], so với lúc thẳng. */
const khuc = (V, i, c) => {
  const R = V.dai / 2, l = V.dai / KHUC, n = KHUC / 2, j = i < n ? n - 1 - i : i - n; let x = 0, y = 0, g = 0;
  for (let k = 0; k <= j; k++) { g = Math.atan((-2 * c * (k + 0.5) * l) / R / R); const e = k < j ? 1 : 0.5; x += l * Math.cos(g) * e; y += l * Math.sin(g) * e; }
  const s = i < n ? -1 : 1; return [s * (x - (j + 0.5) * l), y, (s * g * 180) / Math.PI];
};
export const vatTheo = (dur, H, { doc, ngang, cong, ...them }) => {
  const [a, b] = H.h, V = H.vat, o = V.tam.join(" "), gon = (k, m, v) => (m && Math.abs(v) > 1e-6 ? { [k]: doi(m, (x) => x * v) } : {});
  const vat = { o, ...gon("tx", doc, a), ...gon("ty", doc, b), ...gon("tx2", ngang, -b), ...gon("ty2", ngang, a), ...them };
  if (!cong) return { vat };
  // Chỉ đổi sang các khúc trong lúc tấm thật sự cong; lúc thẳng luôn là một nét liền, không lộ chỗ nối.
  const mc = cong.split(",").map((m) => [parseFloat(m), +m.trim().split(" ")[1]]), cu = mc.findLastIndex((m) => m[1]) + 1;
  // Mốc đổi đặt giữa hai khung hình: sát khung hình dưới 0,5 ms thì máy chạy bỏ mất mốc và hai hình cùng mờ.
  const g = dur / Math.round(dur * 0.06), dau = mc[0][1] ? 0 : Math.max(0, +(Math.floor((mc[0][0] - 4) / g) * g + 4).toFixed(1)), cuoi = Math.min(dur - 3, +(Math.ceil(((mc[cu]?.[0] ?? dur) - 4) / g) * g + 4).toFixed(1));
  const op = { yen: `0L 1, ${dau}L 1, ${dau + 1}L 0, ${cuoi}L 0, ${cuoi + 1}L 1`.replace("0L 1, 0L 1", "0L 1"), dong: `0L 0, ${dau}L 0, ${dau + 1}L 1, ${cuoi}L 1, ${cuoi + 1}L 0`.replace("0L 0, 0L 0", "0L 0") }, e = [b, -a], l = V.dai / KHUC, k = {};
  for (let i = 0; i < KHUC; i++) {
    const u = (i + 0.5) * l - V.dai / 2, f = (z) => doi(cong, (c) => z(khuc(V, i, c)));
    k["k" + i] = { o: `${so(V.tam[0] + e[0] * u)} ${so(V.tam[1] + e[1] * u)}`, up: "vat", tx: f(([p, q]) => e[0] * p + a * q), ty: f(([p, q]) => e[1] * p + b * q), r: f((z) => z[2]), op: op.dong };
  }
  return { vat, vyen: { o, up: "vat", op: op.yen }, ...k };
};
/** Vật ở một kiểu vẽ. ve(tên, d, them) là hàm vẽ; no: nở ra mỗi phía (bản tô 1); ho: bản nét, khúc giữa chỉ có hai cạnh. */
export const veVat = (H, ve, { cong = false, no = 0, ho = false } = {}) => {
  const V = H.vat, R = V.dai / 2 + no, D = V.day / 2 + no, B = V.bo + no, k = B * 0.4477, thang = Math.abs(H.h[0] * H.h[1]) < 1e-6, [a, b] = thang ? H.h : [0, 1];
  const P = (u, v) => `${so(V.tam[0] + b * u + a * v)} ${so(V.tam[1] - a * u + b * v)}`;
  const kin = `M${P(B - R, -D)}L${P(R - B, -D)}C${P(R - k, -D)} ${P(R, k - D)} ${P(R, B - D)}L${P(R, D - B)}C${P(R, D - k)} ${P(R - k, D)} ${P(R - B, D)}L${P(B - R, D)}C${P(k - R, D)} ${P(-R, D - k)} ${P(-R, D - B)}L${P(-R, B - D)}C${P(-R, k - D)} ${P(k - R, -D)} ${P(B - R, -D)}Z`;
  if (!cong) return ve("vat", kin);
  // Bản tô: mỗi khúc có đầu tròn bằng nửa bề dày, nên khớp cong tới đâu mép lồi vẫn liền và tròn.
  const l = V.dai / KHUC, G = 0.02, ra = [ve("vyen", kin)], q = D * 0.5523, tron = (t, s, tu) => `C${P(t + s * q, tu * D)} ${P(t + s * D, tu * q)} ${P(t + s * D, 0)}C${P(t + s * D, -tu * q)} ${P(t + s * q, -tu * D)} ${P(t, -tu * D)}`;
  for (let i = 0; i < KHUC; i++) {
    const x = i * l - V.dai / 2 - G, y = (i + 1) * l - V.dai / 2 + G, s = i ? 1 : -1, t = i ? x : y;
    if (i && i < KHUC - 1) ra.push(ve("k" + i, ho ? `M${P(x, -D)}L${P(y, -D)}M${P(x, D)}L${P(y, D)}` : `M${P(x, -D)}L${P(y, -D)}${tron(y, 1, -1)}L${P(x, D)}${tron(x, -1, 1)}Z`, AN));
    else ra.push(ve("k" + i, `M${P(t, -D)}L${P(s * (R - B), -D)}C${P(s * (R - k), -D)} ${P(s * R, k - D)} ${P(s * R, B - D)}L${P(s * R, D - B)}C${P(s * R, D - k)} ${P(s * (R - k), D)} ${P(s * (R - B), D)}L${P(t, D)}${ho ? "" : tron(t, -s, 1) + "Z"}`, AN));
  }
  return ra.join("");
};
export const veTheo = (H, { cong = false } = {}) => {
  const nv = veVat(H, (p, d, t) => net(p, d, 1, t), { cong, ho: true }), to = (c) => veVat(H, (p, d, t) => mang(p, d, c, t), { cong, no: 1 });
  return {
    outline: nv + veTen(H.ten, 2), "outline-duo": mo(0.3, veVat(H, (p, d, t) => mang(p, d, 2, t), { cong })) + nv + veTen(H.ten, 1),
    fill: to(1) + veTen(H.ten, 2), "fill-duo": mo(0.4, to(2)) + veTen(H.ten, 1),
  };
};
// ===== follow-obj-down =====
export const H = hinhTheo([0, 1]);
export const om = (dur, ten, vat) => spec(dur, { ...tenKeo(dur, H.ten, ten), ...vatTheo(dur, H, vat) }, { tron: true });
const DUR = 900;
export default {
  y: "Mũi tên nhón lên rồi thả mình rơi xuống tấm đệm, giữa đệm lún theo mũi, hai đầu đệm vểnh cong lên ôm lấy mũi tên như hai cánh tay, rồi đệm duỗi phắt ra hất mũi tên bật lên, cả hai về chỗ",
  spec: om(DUR, {
    mui: "130S -.9, 155L -.9, 270F 1.7, 345O 2.75, 430L 2.75, 560O -1, 730S .3, 850S 0", duoi: "130S -.8, 160L -.8, 280F 1.6, 375O 3.9, 430L 3.9, 555O -1, 740S .3, 860S 0", cup: "155L 0, 255S 6, 350O -6, 430L -6, 560S 4, 720S 0",
  }, { doc: "270L 0, 345O 1.15, 430L 1.15, 545O -.4, 700S 0", cong: "270L 0, 415O 4.4, 440L 4.4, 575S -1.3, 700S .5, 840S 0" }),
  ve: veTheo(H, { cong: true }),
};
