import { spec, net, mang, AN } from "./_dung.mjs";
import { khung } from "./file.mjs";
import { doc } from "../ky-td/_td.mjs";
import { cungGoc } from "./arrow-dashed-rotate-anticlockwise.mjs";
import { canh, doi } from "./arrow-rotate-anticlockwise-check.mjs";
import { gon } from "./arrow-door-out.mjs";
// ===== Dùng chung với arrow-dot-rotate-clockwise: cung dài có mũi và một chấm to nằm trong khoảng hở =====
// Góc tính như arrow-dashed-rotate-anticlockwise (0 ở bên phải, tăng theo chiều kim đồng hồ); bản xuôi kim đồng hồ là hình soi gương (h = 1).
const O = "12 12", RAD = Math.PI / 180, so = (n) => +n.toFixed(4);
export const DUOI = 457.93, MUI = 202.29, GOC = 137.86, BK = 9.4398;
const nhan = (m, k) => m.replace(/(\d+[OGFPSL]?) (-?[\d.]+)/g, (_, a, v) => `${a} ${so(v * k)}`);
/** mui: góc mũi đi tới (dương) hay lùi (âm), độ; bot: đuôi cung ngắn lại, độ; canh: hai cánh mũi ngắn đi; s: cỡ vòng; goc, bk: góc và bán kính đặt chấm; bop: cỡ chấm; root: dời cả hình; het: lúc đổi về hình nghỉ. */
export const chamQuay = (dur, h, { mui, bot = "1L 0", canh: c = "1L 0", s = "1L 1", goc, bk = `0L ${BK}`, bop = "1L 1", root, het }) => {
  const G = doc("tx", `0L ${GOC}, ${goc}`, dur), K = doc("tx", `0L ${BK}, ${bk}`, dur), op = doi(het), x = (g) => (h > 0 ? 180 - g : g) * RAD, x0 = [12 + BK * Math.cos(x(GOC)), 12 + BK * Math.sin(x(GOC))];
  return gon(spec(dur, {
    ...(root ? { root: { o: O, ...root } } : {}), yen: { o: O, op: op.yen },
    cung: { o: O, s, r: nhan(mui, h), d: nhan(bot, -1 / (DUOI - MUI) / 1.01), op: op.dong }, canh: { o: O, s, r: nhan(mui, h), d: c, op: op.dong },
    cham: { ...khung(dur, x0.map(so).join(" "), undefined, (t) => ({ tx: 12 + K(t) * Math.cos(x(G(t))) - x0[0], ty: 12 + K(t) * Math.sin(x(G(t))) - x0[1] })), s: bop },
  }, { tron: true }));
};
/** Bốn style. cung, dau: nét lúc nghỉ; to: cung và mũi bản tô. */
export const veCham = (h, cung, dau, to) => {
  const x = h > 0 ? 19 : 5, tron = (r) => `M${so(x - r)} 18.3333a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0-${2 * r} 0Z`, ten = (yen) => yen + net("cung", cungGoc(DUOI, MUI, h), 1, AN) + canh(dau, 1), ro = ten(net("yen", cung) + net("yen", dau)), dac = ten(mang("yen", to)), V = tron(2.6667), D = tron(3.6667);
  return { outline: net("cham", V, 2) + ro, "outline-duo": mang("cham", V, 2, 'opacity=".3"') + net("cham", V) + ro, fill: mang("cham", D, 2) + dac, "fill-duo": mang("cham", D, 2, 'opacity=".4"') + dac };
};
// ===== arrow-dot-rotate-anticlockwise =====
const DUR = 1000;
export default {
  y: "Chấm lùi ra xa rồi lao tới húc vào đuôi cung, bắn mũi tên quay vụt trọn một vòng ngược chiều kim đồng hồ, chấm nhảy vào giữa vòng né cho mũi chạy qua, khoảng hở vừa về tới thì chấm nhảy trở ra chỗ cũ",
  spec: chamQuay(DUR, -1, {
    mui: "262L 0, 300L 20, 620L 335, 655L 357, 700L 366, 810G 360", bot: "262L 0, 300O 8, 420S 0", s: "170S .95, 680L .95, 820G 1", canh: "170S .24, 690L .24, 820O 0", het: 850,
    goc: "170S 156, 185L 156, 262F 130.3, 300L 130.3, 660L 137.86", bk: "170S 8.95, 200L 8.95, 262S 9.44, 268L 9.44, 370O 0, 612L 0, 728S 10, 820G 9.4398", bop: "170S .94, 262F 1.05, 300S .94, 400S 1.08, 600L 1, 728S 1.05, 820G 1",
  }),
  ve: veCham(-1, "M10.6667 21.576c.436.06.8813.0907 1.3333.0907 5.3387 0 9.6667-4.328 9.6667-9.6667S17.3387 2.3333 12 2.3333c-4.0413 0-7.5027 2.48-8.9467 6", "M2.5067 4.4067L3.0507 8.3333L6.976 7.7907", "M12 1.3333C8.6933 1.3333 5.6467 2.8747 3.652 5.3893L3.4973 4.2693C3.4213 3.7213 2.92 3.336 2.3693 3.416 1.8227 3.492 1.44 3.996 1.516 4.544L2.06 8.4707C2.1293 8.9707 2.5573 9.3333 3.0493 9.3333 3.0947 9.3333 3.1413 9.3307 3.188 9.324L7.1133 8.7813C7.6613 8.7053 8.0427 8.2 7.968 7.6533 7.8907 7.1053 7.38 6.728 6.84 6.7987L4.896 7.068C6.496 4.7653 9.128 3.3333 12.0013 3.3333 16.78 3.3333 20.668 7.2213 20.668 12 20.668 16.7787 16.78 20.6667 12.0013 20.6667 11.6013 20.6667 11.1987 20.6387 10.804 20.584 10.2573 20.5173 9.752 20.8907 9.6773 21.4387 9.6027 21.9853 9.984 22.4907 10.532 22.5653 11.016 22.632 11.5107 22.6653 12.0013 22.6653 17.8827 22.6653 22.668 17.88 22.668 11.9987 22.668 6.1173 17.8813 1.3333 12 1.3333Z"),
};
