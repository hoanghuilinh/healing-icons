import { spec, net, mang, khoet, den, track, AN } from "./_dung.mjs";
import { tai } from "./file.mjs";
// ---- Dùng chung cho mặt trời, mặt trăng đứng sau mây (moon-cloud, moon-cloud-bolt, sun-cloud, sun-cloud-bolt) ----
// Vật phía sau là đĩa tròn hay lưỡi liềm đủ hình, mây là hợp của vài đĩa. Hai bên cùng chạy thì mỗi khung tính lại nét phía sau còn thấy tới đâu
// (dừng trước mép mây đúng khe của hình gốc) rồi ghi thành d, nên đầu nét lúc nào cũng bo tròn, không lộ mép cụt.
const D = Math.PI / 180, so = (n) => +n.toFixed(4);
/** Đọc dáng của một bộ phận (dãy mốc như trong spec) ở thời điểm t. */
export const dang = (dur, { o, ...bp }) => {
  const [ox, oy] = o.split(" ").map(Number), T = Object.entries(bp).map(([k, v]) => [k, track(k, v, dur)]);
  return (t) => T.reduce((s, [k, tr]) => { const v = tai(tr, t), n = k.replace(/\d$/, ""); if (n === "s") { s.sx *= v; s.sy *= v; } else if (n === "sx" || n === "sy") s[n] *= v; else s[n] += v; return s; }, { ox, oy, tx: 0, ty: 0, r: 0, sx: 1, sy: 1 });
};
const xuoi = (s, [x, y]) => { const a = (x - s.ox) * s.sx, b = (y - s.oy) * s.sy, c = Math.cos(s.r * D), e = Math.sin(s.r * D); return [s.ox + s.tx + a * c - b * e, s.oy + s.ty + a * e + b * c]; };
const nguoc = (s, [x, y]) => [s.ox + (x - s.ox - s.tx) / s.sx, s.oy + (y - s.oy - s.ty) / s.sy];
/** Khoảng cách từ điểm p tới đường giữa nét mây (âm là đã lọt vào trong mây). */
const xa = (may, dia, p) => { const [x, y] = nguoc(may, p); return Math.min(...dia.map(([a, b, r]) => Math.hypot(x - a, y - b) - r)); };
/** Cung tròn vẽ bằng nhiều đoạn 2,5 độ, từ góc a, dài g độ (âm là ngược chiều kim đồng hồ). */
export const cungGoc = ([x, y], r, a, g) => { const n = Math.ceil(Math.abs(g) / 2.5); return "M" + Array.from({ length: n + 1 }, (_, i) => { const w = (a + (g * i) / n) * D; return `${so(x + r * Math.cos(w))} ${so(y + r * Math.sin(w))}`; }).join("L"); };
/** Hai cung của vật phía sau mây. vat, may: dãy mốc của vật và của mây; dia: các đĩa ghép thành mây; cung: { tên: { a, g, ho } } góc bắt đầu, độ dài lớn nhất, khe tới đường giữa nét mây (số, hoặc hàm theo thời gian).
 *  Trả về bộ phận cho spec: cung chỉ hiện lúc động (AN), "yen" là hình nghỉ. */
export const sauMay = (dur, { tam, r, vat, may, dia, cung }) => {
  const V = dang(dur, vat), M = dang(dur, may), n = Math.round(dur * 0.06) * 2, LUC = Array.from({ length: n + 1 }, (_, i) => (dur * i) / n);
  const toi = (t, { a, g, ho }) => {
    const v = V(t), m = M(t), k = typeof ho === "function" ? ho(t) : ho, f = (w) => xa(m, dia, xuoi(v, [tam[0] + r * Math.cos((a + w) * D), tam[1] + r * Math.sin((a + w) * D)])) - k, h = Math.sign(g);
    for (let w = 0; w < Math.abs(g); w += 1) if (f(h * (w + 1)) < 0) { let u = w, z = w + 1; for (let i = 0; i < 20; i++) { const c = (u + z) / 2; if (f(h * c) < 0) z = c; else u = c; } return u; }
    return Math.abs(g);
  };
  const HIEN = `0L 1, ${dur - 1.2}L 1, ${dur - 0.6}L 0`;
  return { yen: { ...vat, op: `0L 0, ${dur - 1.2}L 0, ${dur - 0.6}L 1` }, dong: { ...vat, op: HIEN },
    ...Object.fromEntries(Object.entries(cung).map(([k, c]) => [k, { ...vat, op: HIEN, d: LUC.map((t) => `${so(t)}L ${so((1 - toi(t, c) / Math.abs(c.g)) / 1.01)}`).join(", ") }])) };
};

// ---- moon-cloud ----
const YEN = "M20.2293 12c.2787-.52.492-1.0813.6267-1.672-.4813.1107-.976.18-1.4907.18-3.692 0-6.6853-2.9933-6.6853-6.6853 0-.5147.0707-1.0093.18-1.4907-2.972.68-5.1947 3.3267-5.1947 6.504 0 .1667.0067.332.0187.496", TRONG = "M20.856 10.328c-.4813.1107-.976.18-1.4907.18-3.692 0-6.6853-2.9933-6.6853-6.6853 0-.5147.0707-1.0093.18-1.4907";
export const MAY = "M18.3333 15c-.5507 0-1.0627.1467-1.52.3827-.5693-2.136-2.4987-3.716-4.8133-3.716s-4.2427 1.5813-4.8133 3.716c-.4573-.236-.9693-.3827-1.52-.3827-1.8413 0-3.3333 1.492-3.3333 3.3333s1.492 3.3333 3.3333 3.3333H18.3333c1.8413 0 3.3333-1.492 3.3333-3.3333s-1.492-3.3333-3.3333-3.3333Z", GO = "M15.4467 16.6653c.3187-.5507.792-1.0027 1.36-1.296";
export const MAYT = "M18.3333 14c-.312 0-.6227.0347-.928.1053-.976-2.068-3.0693-3.4387-5.4053-3.4387s-4.4293 1.3707-5.4053 3.4387c-.3053-.0707-.6147-.1053-.928-.1053-2.3893 0-4.3333 1.944-4.3333 4.3333s1.944 4.3333 4.3333 4.3333H18.3333c2.3893 0 4.3333-1.944 4.3333-4.3333s-1.944-4.3333-4.3333-4.3333Z";
/** Ba đĩa ghép thành đám mây của moon-cloud, sun-cloud (tính theo đường giữa nét). */
export const DIAMAY = [[12, 16.6667, 5], [5.6667, 18.3333, 3.3333], [18.3333, 18.3333, 3.3333]];
const TAM = [14.353, 8.836], R = 6.675;
// Cả vầng trăng khuyết, để mặt nạ hình mây che.
const TRANG = "M12.86 2.332A6.675 6.675 0 1 0 20.856 10.328C20.3747 10.4387 19.88 10.508 19.3653 10.508C15.6733 10.508 12.68 7.5147 12.68 3.8227C12.68 3.308 12.7507 2.8133 12.86 2.332Z";
/** Trăng lăn trên mây. trang: dãy mốc của trăng (không có gốc), may: dãy mốc của mây. */
export const lanTrang = (dur, trang, may) => {
  const vat = { o: TAM.join(" "), ...trang }, m = { o: "12 22.6667", ...may };
  return { trang: vat, may: m, ...sauMay(dur, { tam: TAM, r: R, vat, may: m, dia: DIAMAY, cung: { ngA: { a: -102.93, g: -165, ho: 3.51 }, ngB: { a: 12.92, g: 80, ho: 3.28 } } }) };
};
const trang = (c) => net("yen", YEN, c) + net("dong", TRONG, c, AN) + net("ngA", cungGoc(TAM, R, -102.93, -165), c, AN) + net("ngB", cungGoc(TAM, R, 12.92, 80), c, AN);
const DUR = 920;
export default {
  y: "Trăng nhích sang phải lấy đà rồi lăn nghiêng sang trái như chiếc nôi trên lưng mây, mây trôi ngược sang phải ngang trước mặt trăng, rồi trăng lăn về và mây trôi về chỗ",
  spec: spec(DUR, lanTrang(DUR, { tx: "150O .8, 440G -4, 490L -4, 720G .35, 860G 0", ty: "150O 0, 440G -1.05, 490L -1.05, 720G .05, 860G 0", r: "150O 5, 440G -16, 490L -16, 720G 2, 860G 0" }, { tx: "150O -.8, 450G 1.15, 500L 1.15, 730G -.15, 870G 0", sx: "150O .98, 450G .99, 730G 1", sy: "150O 1.02, 300G .93, 450G 1.03, 730G 1" }), { tron: true }),
  ve: {
    outline: trang(2) + net("may", MAY) + net("may", GO),
    "outline-duo": khoet(den("may", MAY), mang("trang", TRANG, 2, 'opacity=".3"')) + trang(1) + net("may", MAY) + net("may", GO),
    fill: trang(2) + mang("may", MAYT),
    "fill-duo": mang("may", MAYT, 2, 'opacity=".4"') + khoet(den("may", MAYT), mang("trang", TRANG) + net("trang", TRANG)),
  },
};
