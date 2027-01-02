import { spec, mo, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { dangNe } from "./merge.mjs";
// ===== Bàn xoay trưng bày nhìn phối cảnh: ba tấm gắn quanh một trục, trục vặn thì tấm giữa xoay nghiêng đi, tấm bên này hé mở rộng ra, tấm bên kia khép mỏng lại =====
// Mỗi độ xoay là một dáng vẽ thẳng bằng toạ độ nên nét luôn dày 2. u dương: bàn quay sang phải, tấm trái mở ra. Dáng của u âm là ảnh qua gương.
const n = (x) => `${+x.toFixed(1) + 0}`.replace(/^(-?)0\./, "$1."), tr = (a, b, k) => a + (b - a) * k;
const NGHI = {
  ben: "M3.6667 5.5703 3.2627 5.3971C2.8227 5.2092 2.3333 5.5319 2.3333 6.0107V17.9879C2.3333 18.4667 2.8227 18.7893 3.2627 18.6012L3.6667 18.4284M20.3333 5.5703 20.7373 5.3971C21.1773 5.2092 21.6667 5.5319 21.6667 6.0107V17.9879C21.6667 18.4667 21.1773 18.7893 20.7373 18.6012L20.3333 18.4284",
  giua: "M9 20.3333H15C15.736 20.3333 16.3333 19.736 16.3333 19V5C16.3333 4.264 15.736 3.6667 15 3.6667H9C8.264 3.6667 7.6667 4.264 7.6667 5V19C7.6667 19.736 8.264 20.3333 9 20.3333Z",
  giuaDuo: "M8.3333 20.3333H15.6667C16.4027 20.3333 17 19.736 17 19V5C17 4.264 16.4027 3.6667 15.6667 3.6667H8.3333C7.5973 3.6667 7 4.264 7 5V19C7 19.736 7.5973 20.3333 8.3333 20.3333Z",
  dac: "M15.6667 2.6667H8.3333C7.0453 2.6667 6 3.712 6 5V19C6 20.288 7.0453 21.3333 8.3333 21.3333H15.6667C16.9547 21.3333 18 20.288 18 19V5C18 3.712 16.9547 2.6667 15.6667 2.6667Z",
  mo: "M6.6668 6.0528 2.9884 4.4773C2.4715 4.2567 1.8816 4.31 1.4141 4.6205.9467 4.9297.6668 5.4493.6668 6.0105V17.9884C.6668 18.5496.9468 19.0691 1.4141 19.3784 1.6915 19.562 2.0118 19.6557 2.3335 19.6557 2.5548 19.6557 2.7788 19.6108 2.9897 19.5209L6.6668 17.946V6.0528ZM17.3335 6.0528 21.0119 4.4773C21.5288 4.2567 22.1187 4.31 22.5861 4.6205 23.0536 4.9297 23.3335 5.4493 23.3335 6.0105V17.9884C23.3335 18.5496 23.0535 19.0691 22.5861 19.3784 22.3088 19.562 21.9885 19.6557 21.6668 19.6557 21.4455 19.6557 21.2215 19.6108 21.0105 19.5209L17.3335 17.946V6.0528Z",
};
/** Viết các điểm tuyệt đối thành lệnh tương đối một chữ số thập phân cho nhẹ; sai số làm tròn không cộng dồn. */
const gonD = ([m, ...L]) => {
  let p = m.map((v) => Math.round(v * 10)), d = `M${p.map((v) => n(v / 10)).join(" ")}`;
  const noi = (v) => v.map((x) => n(x / 10)).reduce((a, b) => a + (b[0] === "-" ? "" : " ") + b);
  for (const c of L) { const q = c.map((v, i) => Math.round(v * 10) - p[i % 2]), e = q.slice(-2); d += c.length > 2 ? `q${noi(q)}` : e[0] ? `l${noi(q)}` : `v${n(e[1] / 10)}`; p = [p[0] + e[0], p[1] + e[1]]; }
  return d;
};
/** Tấm bốn cạnh, hai cạnh đứng ở a và b cao nửa là ha, hb, góc bo ra ở cạnh a, rb ở cạnh b (0 là góc nhọn, chỗ khuất dưới hình khác). */
const tam = (a, b, ha, hb, ra, rb = ra) => {
  const w = b - a, d = (hb - ha) / w, qa = Math.min(ra, w / 2), qb = Math.min(rb, w / 2), ta = ha + d * qa, tb = hb - d * qb;
  return `${gonD([[a, 12 - ha + ra], ...(ra ? [[a, 12 - ha, a + qa, 12 - ta]] : []), [b - qb, 12 - tb], ...(rb ? [[b, 12 - hb, b, 12 - hb + rb]] : []), [b, 12 + hb - rb], ...(rb ? [[b, 12 + hb, b - qb, 12 + tb]] : []), [a + qa, 12 + ta], ...(ra ? [[a, 12 + ha, a, 12 + ha - ra]] : [])])}Z`;
};
/** Tấm bên hở cạnh trong: cạnh ngoài ở o cao nửa h, hai râu vươn tới i, thấp dần `doc2` mỗi đơn vị; góc bo cong cho khớp lúc nghỉ. */
const rau = (o, i, h, doc2) => { const y = h - doc2 * Math.abs(i - o), x = Math.min(0.9, 0.7 * Math.abs(i - o)), g = Math.sign(i - o) * x, c = h - doc2 * x; return gonD([[i, 12 - y], [o + g, 12 - c], [o, 12 - h, o, 13 - h], [o, 11 + h], [o, 12 + h, o + g, 12 + c], [i, 12 + y]]); };
/** k: hình lúc u = 1. vao, ra: cạnh tấm giữa phía khép và phía mở chạy tới đâu (đo từ mép phía mở); ngoaiMo, ngoaiKhep: cạnh ngoài hai tấm bên; cao, thap: nửa cao hai cạnh tấm giữa; caoBen: nửa cao cạnh ngoài tấm mở. */
const hinh = (k, u, them) => {
  const s = Math.abs(u), g = (x) => (u < 0 ? 24 - x : x), P = { a: tr(7.6667, k.ra, s), b: tr(16.3333, k.vao, s), ha: tr(8.3333, k.thap, s), hb: tr(8.3333, k.cao, s) };
  const mo1 = { o: tr(2.3333, k.ngoaiMo, s), h: tr(7, k.caoBen, s) }, kh = { o: tr(21.6667, k.ngoaiKhep, s), h: tr(7, k.caoKhep, s) };
  const lat = (a, b, ha, hb, r, r2) => (u < 0 ? tam(24 - b, 24 - a, hb, ha, r2 ?? r, r) : tam(a, b, ha, hb, r, r2));
  if (them === "ben") return rau(g(mo1.o), g(P.a - 4), mo1.h, tr(0.43, 0.16, s)) + rau(g(kh.o), g(Math.max(P.b + 3.6, kh.o - tr(1.3333, 0.5, s))), kh.h, 0.43);
  if (them === "mo") return lat(mo1.o - 1.6667, P.a, mo1.h + 1.5, mo1.h + 1.5 - tr(0.43, 0.16, s) * (P.a - mo1.o + 1.6667), 2, 0) + lat(P.b, kh.o + 1.6667, kh.h + 1.5 - 0.43 * (kh.o + 1.6667 - P.b), kh.h + 1.5, 0, 2);
  const e = { giua: 0, giuaDuo: 0.6667, nen: 0.6667, dac: 1.6667 }[them], c = them === "dac" ? 1 : 0;
  return lat(P.a - e, P.b + e, P.ha + c, P.hb + c, them === "nen" ? 0 : 1.3333 + c);
};
/** u: mốc xoay (1 là hé hết tấm trái, âm là quay ngược); k: hình lúc hé hết; root: mốc cả bàn. */
export const banXoay = (dur, u, k, root) => {
  const U = doc("tx", u, dur), P = dangNe(dur, "v", (t) => { const v = U(t), b = v < 0.12 ? 0.04 : 0.08; return [v < 0.12 ? Math.round(v / b) * b : 1 - Math.round((1 - v) / b) * b]; }, [0.01]); // nấc theo lưới cố định để lượt đi và lượt về dùng chung dáng
  const lop = (kieu, loai, c) => { const m = c === 2 ? "var(--hi-c2,currentColor)" : "currentColor"; return `<g data-lop="" style="fill:${kieu === "net" ? "none" : m};stroke:${kieu === "net" ? m : "none"}" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">${P.hinh.map(([p, [v]], i) => `<path ${c === 2 ? 'data-color="color-2" ' : ""}data-part="${p}" d="${v ? [].concat(loai).map((l) => hinh(k, v, l)).join("") : [].concat(loai).map((l) => NGHI[l] ?? NGHI.giuaDuo).join("")}" ${i ? AN : ""}/>`).join("")}</g>`; };
  return { spec: spec(dur, { ...(root ? { root } : {}), ...P.bp }, { tron: true }), ve: { outline: lop("net", "ben", 2) + lop("net", "giua"), "outline-duo": mo(0.3, lop("mang", "nen", 2)) + lop("net", ["giuaDuo", "ben"]), fill: lop("net", "ben", 2) + lop("mang", "dac"), "fill-duo": mo(0.4, lop("mang", "mo", 2)) + lop("mang", "dac") } };
};
export default {
  y: "Vặn bàn trưng bày: bàn bị ghì ngược một chút, rồi xoay sang phải, tấm giữa quay nghiêng về bên phải cạnh gần cao lên cạnh xa thấp xuống, tấm trái hé mở rộng ra cho xem, tấm phải khép mỏng dính mép, khựng một nhịp, rồi lò xo trục kéo bàn quay về lố nhẹ qua bên kia và dừng",
  ...banXoay(900, "150S -.27, 180L -.27, 375S 1, 450L 1, 660S -.16, 820S 0", { ra: 12.3, vao: 18.2, thap: 6.9, cao: 9.2, ngoaiMo: 2, caoBen: 7.1, ngoaiKhep: 22.2, caoKhep: 7.2 }),
};
