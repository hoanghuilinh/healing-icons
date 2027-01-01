import { spec, track, net, mang, mo, khoet, AN } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
import { chia } from "./link-2-slash.mjs";
import { DU, netNe, yenDong } from "./chats.mjs";
import { theoXien } from "./envelope-arrow-right.mjs";
import { tach } from "../ky-td/_td.mjs";
const n4 = (v) => +v.toFixed(4), K = 0.5523;
const PHANG = 'style="stroke-linecap:butt"';
// Bản màu 2 đã có thuộc tính style riêng nên không thêm style lần nữa được.
const canh = (p, d, c, them) => (c === 2 ? net(p, d, c, them).replace('linecap="round"', 'linecap="butt"') : net(p, d, c, `${PHANG} ${them}`));
/** Bong bóng vuông có đuôi co giãn được mà nét luôn dày 2. Hộp H: { x0, x1, y0, y1 } mép giữa nét, r bán kính góc, xa và xb: chân đuôi trái và phải, dinh: [x, y] chóp đuôi (thẳng dưới chân trái).
 * hopDong trả về các bộ phận (đều `up: than`): vỏ ngoài và lòng trong co giãn theo bốn mép, đuôi vươn hay lún theo đáy, chóp đuôi đứng yên. f: { T, B, L, P } dãy mốc dời của đỉnh, đáy, mép trái, mép phải (đơn vị khung, âm là lên trên hay sang trái).
 * Lúc nghỉ hiện hình gốc (`yen`), lúc động đổi sang các mảnh nên spec phải có { tron: true }. */
export const hopDong = (dur, H, than, f) => {
  const { x0, x1, y0, y1, xa, xb, dinh: [xd, yd] } = H, op = yenDong(dur), T = Object.fromEntries(["T", "B", "L", "P"].map((k) => [k, f[k] ? track("ty", f[k], dur) : null])), v = (k, t) => (T[k] ? tai(T[k], t) : 0);
  const p = (o, g) => ({ ...khung(dur, o, "than", g), op: op.dong }), dai = (a, b, da, db) => (b + db - a - da) / (b - a);
  // Cạnh phải của đuôi: kéo dọc theo chính nó rồi quay, chóp đứng yên.
  const cheo = (t) => { const dx = xb - xd, dy = y1 - yd, l = Math.hypot(dx, dy), ey = dy + v("B", t), m = Math.hypot(dx, ey) / l, g = Math.atan2(ey, dx) - Math.atan2(dy, dx), u = dx / l, w = dy / l, a = 1 + (m - 1) * u * u, b = (m - 1) * u * w, d = 1 + (m - 1) * w * w, c = Math.cos(g), s = Math.sin(g); return tach(c * a - s * b, s * a + c * b, c * b - s * d, s * b + c * d); };
  const L = (t) => v("L", t), P = (t) => v("P", t), Tr = (t) => v("T", t), B = (t) => v("B", t);
  return {
    than, yen: { o: than.o, up: "than", op: op.yen },
    kt: p(`${xa} ${y1}`, (t) => ({ ty: B(t) })), dt: p(`${xd} ${yd}`, (t) => ({ sy: (yd - y1 - B(t)) / (yd - y1) })), dp: p(`${xd} ${yd}`, cheo),
    // Chóp đuôi là chấm tròn riêng, không co giãn: hai cạnh đuôi bị nén hay kéo thì đầu tròn vẫn khớp mép.
    chop: { o: `${xd} ${yd}`, up: "than", op: op.dong },
    ruot: p(`${x0} ${y0}`, (t) => ({ tx: L(t), ty: Tr(t), sx: dai(x0, x1, L(t), P(t)), sy: dai(y0, y1, Tr(t), B(t)) })),
    ngoai: p(`${n4(x0 - 1)} ${n4(y0 - 1)}`, (t) => ({ tx: L(t), ty: Tr(t), sx: dai(x0 - 1, x1 + 1, L(t), P(t)), sy: dai(y0 - 1, y1 + 1, Tr(t), B(t)) })),
    // Hai lỗ trong mặt nạ để mở sẵn (không có op), nếu không 1 ms đầu vỏ ngoài lấp kín lòng.
    mieng: khung(dur, `${xa} ${y1}`, "than", (t) => ({ ty: B(t) })), trong: khung(dur, `${n4(x0 + 1)} ${n4(y0 + 1)}`, "than", (t) => ({ tx: L(t), ty: Tr(t), sx: dai(x0 + 1, x1 - 1, L(t), P(t)), sy: dai(y0 + 1, y1 - 1, Tr(t), B(t)) })),
  };
};
const hopTron = (p, x0, x1, y0, y1, r, c) => { const q = n4(r * (1 - K)), [a, b, e, f] = [x0 + r, x1 - r, y0 + r, y1 - r].map(n4), [X, Z, Y, W] = [x0, x1, y0, y1].map(n4); return mang(p, `M${a} ${Y}H${b}C${n4(x1 - q)} ${Y} ${Z} ${n4(y0 + q)} ${Z} ${e}V${f}C${Z} ${n4(y1 - q)} ${n4(x1 - q)} ${W} ${b} ${W}H${a}C${n4(x0 + q)} ${W} ${X} ${n4(y1 - q)} ${X} ${f}V${e}C${X} ${n4(y0 + q)} ${n4(x0 + q)} ${Y} ${a} ${Y}Z`, c, AN); };
const duoi = ({ xd, yd, y1, xb }, c) => mang("dt", `M${xd} ${yd}V${n4(y1 - 0.4)}H${n4(xb + 0.4)}V${y1}Z`, c, AN);
/** Ruột nhạt của Outline Duo (nằm dưới viền). */
export const hopRuot = ({ x0, x1, y0, y1, r, xb, dinh: [xd, yd] }, c = 1) => hopTron("ruot", x0, x1, y0, y1, r, c) + duoi({ xd, yd, y1, xb }, c);
/** Viền (màu c) của hộp H, chỉ hiện lúc động: vỏ ngoài trừ lòng trong, hai hộp co giãn riêng theo cùng bốn mép nên thành luôn dày 2 và không có chỗ nối; đuôi là hai nét, miệng đuôi khoét thông với lòng. */
export const hopNet = ({ x0, x1, y0, y1, r, xa, xb, dinh: [xd, yd] }, c = 1) => {
  const den2 = (s) => s.replace(/fill="currentColor"/, 'fill="#000"').replace(AN, "");
  return khoet(den2(hopTron("trong", x0 + 1, x1 - 1, y0 + 1, y1 - 1, r - 1, 1)) + den2(mang("mieng", `M${xa} ${n4(y1 - 1.5)}H${xb}V${n4(y1 + 1.5)}H${xa}Z`, 1, AN)), hopTron("ngoai", x0 - 1, x1 + 1, y0 - 1, y1 + 1, r + 1, c), "b")
    + net("kt", `M${xa} ${y1}h.0013M${xb} ${y1}h.0013`, c, AN) + canh("dt", `M${xd} ${yd}V${y1}`, c, AN) + canh("dp", `M${xd} ${yd}L${xb} ${y1}`, c, AN) + net("chop", `M${xd} ${yd}h.0013`, c, AN);
};
/** Khối đặc của Fill, Fill Duo. */
export const hopTo = ({ x0, x1, y0, y1, r, xb, dinh: [xd, yd] }, c = 1) => hopTron("ngoai", x0 - 1, x1 + 1, y0 - 1, y1 + 1, r + 1, c) + duoi({ xd, yd, y1, xb }, c) + canh("dt", `M${xd} ${yd}V${y1}`, c, AN) + canh("dp", `M${xd} ${yd}L${xb} ${y1}`, c, AN) + net("chop", `M${xd} ${yd}h.0013`, c, AN);
/** Bốn style của hộp: NET, KHOI, KHOID là hình gốc lúc nghỉ (nét, Fill, Fill Duo). */
export const veHop = (H, NET, KHOI, KHOID, c = 1, cT = c) => ({
  outline: net("yen", NET, c) + hopNet(H, c),
  "outline-duo": mo(0.3, mang("yen", NET, 2), hopRuot(H, 2)) + net("yen", NET) + hopNet(H),
  fill: mang("yen", KHOI, cT) + hopTo(H, cT),
  "fill-duo": mo(0.4, mang("yen", KHOID, 2), hopTo(H, 2)),
});

/** Thân gốc của họ message-*. */
export const HOP = { x0: 2.3333, x1: 21.6667, y0: 3, y1: 17.6667, r: 2.6667, xa: 7.6667, xb: 12.6667, dinh: [7.6667, 21.6667] };
export const NET = "M19 3H5C3.5267 3 2.3333 4.1947 2.3333 5.6667V15C2.3333 16.472 3.5267 17.6667 5 17.6667H7.6667V21.6667L12.6667 17.6667H19C20.4733 17.6667 21.6667 16.472 21.6667 15V5.6667C21.6667 4.1947 20.4733 3 19 3Z";
export const KHOI = "M19 2H5c-2.0227 0-3.6667 1.644-3.6667 3.6667v9.3333c0 2.0227 1.644 3.6667 3.6667 3.6667h1.6667v3c0 .384.22.7347.5667.9013.1373.0667.2853.0987.4333.0987.2227 0 .444-.0747.6253-.22l4.7253-3.78h5.9827c2.0227 0 3.6667-1.644 3.6667-3.6667V5.6667c0-2.0227-1.644-3.6667-3.6667-3.6667Z";
export const KHOID = "M5 2C2.9741 2 1.3333 3.6427 1.3333 5.6667V15C1.3333 17.024 2.9741 18.6667 5 18.6667H6.6667V21.6667C6.6667 22.0511 6.887 22.4015 7.2335 22.568C7.5799 22.7345 7.9912 22.6877 8.2914 22.4476L13.0175 18.6667H19C21.026 18.6667 22.6667 17.024 22.6667 15V5.6667C22.6667 3.6427 21.026 2 19 2H5Z";

/* Thân message-* hở góc dưới phải vì dấu (message-arrow-right, và các icon message-* sau này). Viền là hai nét cùng đi từ chóp đuôi: `tren` qua cạnh trái, đỉnh rồi xuống cạnh phải; `duoi` lên cạnh đuôi, đáy rồi lên cạnh phải. Đầu mỗi nét luôn né dấu, dấu đi xa thì nét mọc theo qua góc. */
const TREN = "M7.6667 21.6667V17.6667H5C3.5267 17.6667 2.3333 16.472 2.3333 15V5.6667C2.3333 4.1947 3.5267 3 5 3H19C20.4733 3 21.6667 4.1947 21.6667 5.6667V16", DUOI = "M7.6667 21.6667L12.6667 17.6667H19C20.4733 17.6667 21.6667 16.472 21.6667 15V9";
/** Bộ phận của thân hở. than: chuyển động (r, tx, ty, k quanh o); vat(t): đường gấp khúc của dấu lúc t theo toạ độ khung, day: nửa bề dày nét của dấu; tren, duoi: [x, y] chỗ dứt của hai nét lúc nghỉ; hep: hai nét mọc thêm tối đa mấy đơn vị; khe: mép tới mép giữa lượt. */
export const thanNe = (dur, { than, vat, day = 1, tren, duoi, khe = 1.7, hep = [4, 9], v = 1.7 }) => {
  const M = theoXien(dur, than), op = yenDong(dur);
  const mot = (d, dau, xa) => ({ ...khung(dur, than.o, "than", ((k) => (t) => ({ d: k(t) }))(netNe(dur, { d, dau, M, vat, day, khe, xa: () => xa, v }).kenh)), op: op.dong });
  return { than, yen: { o: than.o, up: "than", op: op.yen }, dong: { o: than.o, up: "than", op: op.dong }, tren: mot(TREN, tren, hep[0]), duoi: mot(DUOI, duoi, hep[1]) };
};
/** Bốn style của thân hở. khungNet, nen: nét và mảng nhạt gốc; ho: lỗ quanh dấu (đi theo dấu, mỗi phía 2 đơn vị); phu, phut, phutD(c): dấu bản nét, Fill, Fill Duo. */
export const veThanNe = ({ khungNet, nen, ho, phu, phut = phu, phutD = phut }) => {
  const vien = net("yen", khungNet) + net("tren", chia(TREN) + DU, 1, AN) + net("duoi", chia(DUOI) + DU, 1, AN);
  return {
    outline: vien + phu(2),
    "outline-duo": mo(0.3, mang("yen", nen, 2), khoet(ho, mang("dong", NET, 2, AN), "n")) + vien + phu(1),
    fill: khoet(ho, mang("than", KHOI)) + phut(2),
    "fill-duo": khoet(ho, mang("than", KHOID, 2, 'opacity=".4"')) + phutD(1),
  };
};

// Nén: đỉnh hạ 3,4, đáy hạ 1,9, hai bên phình; vươn: đỉnh chạm gần mép trên, đáy nhấc làm đuôi dài ra, hai bên thót lại; rồi nghiêng quanh mũi đuôi và lún trả một nhịp.
const DUR = 900;
export default {
  y: "Bong bóng nhún trên mũi đuôi như lò xo: nén bẹp xuống cho đuôi lún ngắn lại, bật vươn cao thót eo và ngả đầu, rơi xuống lún thêm một nhịp nhỏ rồi đứng yên",
  spec: spec(DUR, hopDong(DUR, HOP,
    { o: "7.6667 21.6667", r: "215L 0, 380O -4, 440L -4, 600G 1.5, 780G 0", tx: "215L 0, 380O .2, 440L .2, 600G 0" },
    { T: "170S 3.9, 215L 3.9, 375O -.9, 440L -.9, 600G 1.4, 740G -.3, 860G 0", B: "170S 2, 215L 2, 375O -2.2, 440L -2.2, 600G .7, 740G -.15, 860G 0", L: "170S -.9, 215L -.9, 375O 1.7, 440L 1.7, 600G -.4, 740G 0", P: "170S .9, 215L .9, 375O -2.4, 440L -2.4, 600G .4, 740G 0" },
  ), { tron: true }),
  ve: veHop(HOP, NET, KHOI, KHOID),
};
