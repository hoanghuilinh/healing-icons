import { spec, net, mang, mo, khoet, AN } from "./_dung.mjs";
import { yenNghi, gonMoc, gon, nutCua, hienDong } from "./arrow-trend-down.mjs";
import { doc } from "../ky-td/_td.mjs";
// Hai mũi tên đậm giống hệt nhau, mũi sau là mũi trước xoay 180 độ quanh 12 12 và nằm dưới. Mỗi mũi có ba phần: đầu (m), đuôi (d), đoạn thân nối (t, co giãn dọc trục nên nét vẫn dày 2);
// mũi trước mang theo một quầng khoét vào mũi sau, nên lướt tới đâu khe hở đi tới đó và luôn rõ mũi nào đè mũi nào.
const CO = 15, TREN = 11.6653, DUOI_Y = 17.6653, TRUC = 14.6653, so = (n) => +n.toFixed(4);
/** x của đuôi: bản viền và fill; fill-duo có thân dài hơn. */
const DUOI_X = { "": 8.3333, x: 7 };
/** Xoay 180 độ quanh 12 12 (đường chỉ có toạ độ tuyệt đối M L H V C). */
const quay = (d) => d.replace(/-?[\d.]+/g, (x) => so(24 - x));
/**
 * Bộ phận của một mũi. p: "f" mũi trước (chỉ sang phải), "s" mũi sau (chỉ sang trái). Mốc, đơn vị, tính theo hướng chỉ của chính nó: mui, duoi: đầu, đuôi đi tới;
 * lech: dạt ngang, dương là về phía mũi kia; nghieng: độ, xoay quanh giữa thân.
 */
export const muiDam = (dur, p, { mui, duoi, lech, nghieng, x }) => {
  const h = p === "f" ? 1 : -1, nhan = (m, k) => m?.replace(/(-?[\d.]+)(?=\s*(,|$))/g, (v) => +(v * k).toFixed(3)), D = (a, b) => (h > 0 ? `${a} ${b}` : `${so(24 - a)} ${so(24 - b)}`), op = hienDong(dur), up = `${p}c`;
  const M = doc("tx", mui, dur), U = doc("tx", duoi, dur), than = (l) => gonMoc((t) => 1 + (M(t) - U(t)) / l, dur, 0.002, nutCua(mui, duoi), 1, 4);
  const o = Object.fromEntries(Object.entries({
    c: gon({ o: D(14, TRUC), tx: nhan(x, h), ty: nhan(lech, -h), r: nghieng }), m: { o: D(CO, TRUC), up, tx: nhan(mui, h), op }, d: { o: D(CO, TRUC), up, tx: nhan(duoi, h), op },
    ...Object.fromEntries(Object.entries(DUOI_X).map(([k, v]) => [`t${k}`, gon({ o: D(CO, TRUC), up, tx: nhan(mui, h), sx: than(CO - v - 1.3333), op })])),
  }).map(([k, v]) => [p + k, v]));
  // Quầng khoét đi cùng mũi trước nhưng hiện suốt: bật tắt cùng hình động thì có một thoáng mặt nạ mới khoét nửa chừng.
  return p === "s" ? o : { ...o, ...Object.fromEntries(Object.entries(o).filter(([k]) => k !== up).map(([k, { op: _, ...v }]) => [`q${k.slice(1)}`, v])) };
};
const DAU = `M14 ${TREN}H15V8.324C15 7.7227 15.732 7.4307 16.148 7.864L22.0773 14.0507C22.4067 14.3947 22.4067 14.9373 22.0773 15.2813L16.148 21.468C15.732 21.9013 15 21.608 15 21.0067V${DUOI_Y}H14`;
const duoi = (x) => `M${so(x + 1.6)} ${TREN}H${so(x + 1.3333)}C${so(x + 0.5973)} ${TREN} ${x} 12.2627 ${x} 12.9987V16.332C${x} 17.068 ${so(x + 0.5973)} ${DUOI_Y} ${so(x + 1.3333)} ${DUOI_Y}H${so(x + 1.6)}`;
/** Phần động của một mũi. kieu: "net" (viền), "long" (lòng mờ), "dac" (tô đặc), hoặc số: bề rộng quầng khoét quanh mép ngoài, màu đen. */
const ve = (p, kieu, c = 1, k = "") => {
  const q = p === "s" ? quay : (d) => d, ten = typeof kieu === "number" ? "q" : p, a = DUOI_X[k] + 1.3333, khe = typeof kieu === "number" ? kieu : 0;
  const thanh = (y1, y2, e) => q(`M${so(a - e)} ${so(y1)}H${so(CO + e)}V${so(y2)}H${so(a - e)}Z`);
  const mau = khe ? 'fill="#000" stroke="#000"' : c === 2 ? 'style="fill:var(--hi-c2,currentColor);stroke:var(--hi-c2,currentColor)" data-color="color-2"' : 'fill="currentColor" stroke="currentColor"';
  const to = (part, d) => `<path data-part="${part}" ${mau} stroke-width="${2 + 2 * khe}" stroke-linecap="butt" stroke-linejoin="round" d="${d}" ${khe ? "" : AN}/>`, dac = (part, d) => (khe ? `<path data-part="${part}" fill="#000" d="${d}"/>` : mang(part, d, c, AN));
  const m = q(DAU), d = q(duoi(DUOI_X[k]));
  if (kieu === "net") return net(`${p}d`, d, c, AN) + dac(`${p}t${k}`, thanh(TREN - 1, TREN + 1, 0.05) + thanh(DUOI_Y - 1, DUOI_Y + 1, 0.05)) + net(`${p}m`, m, c, AN);
  if (kieu === "long") return mang(`${p}d`, `${d}Z`, 2, AN) + mang(`${p}t${k}`, thanh(TREN, DUOI_Y, 0.3), 2, AN) + mang(`${p}m`, `${m}Z`, 2, AN);
  return to(`${ten}d`, d + "Z") + dac(`${ten}t${k}`, thanh(TREN - 1 - khe, DUOI_Y + 1 + khe, 0.3)) + to(`${ten}m`, m + "Z");
};
/** Hai đầu nét hở của mũi sau lúc nghỉ [x, y, hướng đi tiếp]. Miếng che đen và chấm trắng trong mặt nạ giữ đầu nét tròn đúng chỗ; khi chạy chúng trượt tiếp vào dưới quầng khoét nên nét mọc dài ra êm, khuất hẳn thì tắt (tat), lúc về bật lại (bat). */
const HO = [[11.6667, 6.3333, 1, 0], [4.6667, 12.8108, 0.692, 0.7219]];
export const dauHo = (dur, mui, ra, [tat, bat]) => Object.fromEntries(HO.map(([x, y, a, b], i) => [`so${i}`, { o: `${x} ${y}`, up: "sc", op: `0L 1, ${tat}L 1, ${tat + 1}L 0, ${bat}L 0, ${bat + 1}L 1`, tx: mui.replace(/(-?[\d.]+)(?=\s*(,|$))/g, (v) => so(-v)), tx2: nhanMoc(ra, a * 3), ...(b ? { ty: nhanMoc(ra, b * 3) } : {}) }]));
const nhanMoc = (m, k) => m.replace(/(-?[\d.]+)(?=\s*(,|$))/g, (v) => +(v * k).toFixed(3));
const veHo = HO.map(([x, y, a, b], i) => { const q = (f, v) => `${so(x + f * a - v * b)} ${so(y + f * b + v * a)}`; return `<g data-part="so${i}"><path fill="#000" d="M${q(0, -1.2)}L${q(4, -1.2)}L${q(4, 1.2)}L${q(0, 1.2)}Z"/><path fill="#fff" d="M${so(x - 1)} ${y}a1 1 0 1 1 2 0a1 1 0 1 1-2 0z"/></g>`; }).join("");
const SAU = "M11.6667 6.3333H9V2.992C9 2.3906 8.268 2.0973 7.852 2.5307L1.9227 8.7173C1.5934 9.0613 1.5934 9.604 1.9227 9.948L4.6667 12.8108";
const TRUOC = "M16.148 7.864 22.0773 14.0507C22.4067 14.3947 22.4067 14.9373 22.0773 15.2813L16.148 21.468C15.732 21.9013 15 21.608 15 21.0067V17.6653H9.6667C8.9307 17.6653 8.3333 17.068 8.3333 16.332V12.9987C8.3333 12.2627 8.9307 11.6653 9.6667 11.6653H15V8.324C15 7.7227 15.732 7.4307 16.148 7.864Z";
const KHE = 1.33, vien = (c) => net("yen", SAU, c) + khoet(veHo + ve("f", KHE), ve("s", "net", c)) + net("yen", TRUOC) + ve("f", "net");
const DUR = 900, MUI_S = "190S -1.4, 250L -1.4, 345F .55, 450L .55, 590S -.5, 750S 0", LAN = "90S -.88, 230L -.88, 380S 0";
export default {
  y: "Mũi trước trườn lùi đè lên mũi sau, mũi sau lùi chui xuống dưới, rồi cả hai lướt vụt qua nhau mỗi mũi một ngả, đuôi còn níu lại làm thân giãn dài, bật theo rồi cả hai nhún về chỗ",
  spec: spec(DUR, {
    yen: yenNghi(DUR),
    ...muiDam(DUR, "f", { mui: "190S -4, 210L -4, 310F .55, 420L .55, 560S -.5, 720S 0", duoi: "190S -.9, 245L -.9, 350F 1, 400O 1.3, 560S -.4, 720S 0", lech: LAN }),
    ...muiDam(DUR, "s", { mui: MUI_S, duoi: "30L 1.6, 85L 1.6, 200S -.8, 262L -.8, 365F 1, 435O 1.3, 590S -.4, 750S 0", lech: LAN }), ...dauHo(DUR, MUI_S, "90S 1, 610L 1, 750S 0", [90, 610]),
  }, { tron: true }),
  ve: {
    outline: vien(2), "outline-duo": mo(0.3, mang("yen", TRUOC, 2), ve("f", "long")) + vien(1),
    fill: mang("yen", "M2.7182 9.3327 8 3.8216V6.3333C8 6.8855 8.4479 7.3333 9 7.3333H11.6667C12.2188 7.3333 12.6667 6.8855 12.6667 6.3333 12.6667 5.7812 12.2188 5.3333 11.6667 5.3333H10V2.9922C10 2.3079 9.5906 1.7011 8.9564 1.4459 8.323 1.192 7.6068 1.3436 7.1303 1.8384L1.2006 8.0252C.498 8.7583.498 9.9067 1.2006 10.6397L3.9447 13.5024C4.1414 13.7075 4.4036 13.8104 4.6667 13.8104 4.9154 13.8104 5.1647 13.718 5.3587 13.5324 5.7571 13.1503 5.7708 12.5168 5.3887 12.1184L2.7182 9.3327Z", 2)
      + khoet(veHo + ve("f", KHE), ve("s", "net", 2)) + mang("yen", "M22.7995 13.3587 16.8697 7.1719C16.3951 6.6784 15.6776 6.5228 15.0429 6.7793 14.4095 7.0339 14 7.6407 14 8.3243V10.6655H9.6667C8.3803 10.6655 7.3333 11.7124 7.3333 12.9988V16.3321C7.3333 17.6185 8.3803 18.6655 9.6667 18.6655H14V21.0067C14 21.6909 14.4095 22.2977 15.0436 22.5529 15.2473 22.6349 15.4596 22.6747 15.6692 22.6747 16.1132 22.6747 16.5468 22.4963 16.8697 22.1604L22.7995 15.9736C23.502 15.2405 23.502 14.0917 22.7995 13.3587Z") + ve("f", "dac"),
    "fill-duo": mo(0.4, mang("yen", "M22.8 13.36 16.872 7.1733C16.396 6.68 15.6787 6.5253 15.0467 6.7813 14.412 7.036 14.0027 7.6427 14.0027 8.3267V10.668H8.3333C7.0467 10.668 6 11.7147 6 13.0014V16.3347C6 17.6213 7.0467 18.668 8.3333 18.668H14V21.0093C14 21.6933 14.4107 22.3 15.044 22.5547 15.2467 22.6373 15.46 22.676 15.6693 22.676 16.1133 22.676 16.548 22.4973 16.8707 22.1613L22.7973 15.9747C23.5 15.2413 23.5 14.0933 22.7973 13.36H22.8Z", 2), ve("f", "dac", 2, "x"))
      + mang("yen", "M4 13.5644V13.0012C4 10.6118 5.944 8.6679 8.3334 8.6679H12.0027V8.3267C12.0027 7.1072 12.6008 6.008 13.5672 5.3332H9.999V2.9917C9.999 2.3079 9.5883 1.7011 8.955 1.4465 8.7523 1.3639 8.539 1.3251 8.3296 1.3251 7.8856 1.3251 7.451 1.5037 7.1283 1.8397L1.2016 8.0265C.499 8.7599.499 9.9077 1.2016 10.6411H1.199L4 13.5644Z") + khoet(ve("f", 2, 1, "x"), ve("s", "dac", 1, "x")),
  },
};
