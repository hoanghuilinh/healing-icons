import { spec, net, mang, mo } from "./_dung.mjs";
import { k60 } from "./repeat-2.mjs";
// ===== sorting: so cây, mũi tên gõ xuống, mỗi cú gõ một cặp dòng đổi chỗ. =====
const HANG = 4, Y = [4.3333, 8.3333, 12.3333], X = [15, 17.6667, 20.3333];
const moc = (k) => Object.fromEntries(Object.entries(k).map(([a, v]) => [a, /^o$/.test(a) ? v : k60(v.replace(/(-?[\d.]+)h/g, (_, n) => +(n * HANG).toFixed(4)))]));
/** Mốc viết bằng số khung 60 Hz; số kèm chữ h là số hàng (4 đơn vị). ten: mũi tên (gốc ở đỉnh mũi); d1, d2, d3: dòng ngắn, vừa, dài (gốc giữa dòng; d: rụt đầu phải). */
export const soCay = (dur, { ten, d1, d2, d3 }) => spec(dur, { ten: { o: "7.6667 20.3333", ...moc(ten) }, ...Object.fromEntries([d1, d2, d3].map((k, i) => ["d" + (i + 1), { o: `${+((12.3333 + X[i]) / 2).toFixed(3)} ${Y[i]}`, ...moc(k) }])) }, { tron: true });
// Đoạn phụ không vẽ nới khung bao cho nét nghiêng khỏi răng cưa.
const dong = (c) => Y.map((y, i) => net("d" + (i + 1), `M12.3333 ${y}H${X[i]}`, c)).reverse().join("");
const ten = (c) => net("ten", "M11.3333 16.6667 7.6667 20.3333 4 16.6667M7.6667 20.3333V3.6667", c);
const TEN = "m10.6267 15.96-1.96 1.96V3.6667c0-.552-.448-1-1-1s-1 .448-1 1V17.9187l-1.96-1.96c-.3907-.3907-1.024-.3907-1.4147 0s-.3907 1.024 0 1.4147l3.6667 3.6667c.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933l3.6667-3.6667c.3907-.3907.3907-1.024 0-1.4147s-1.024-.3907-1.4147 0Z";
export const VE = { outline: dong(1) + ten(2), "outline-duo": dong(1) + ten(1), fill: dong(1) + mang("ten", TEN, 2), "fill-duo": mo(0.4, dong(2)) + mang("ten", TEN) };
export default {
  y: "So cây: mũi tên rút lên, ba dòng xộc lộn thứ tự, rồi mũi gõ xuống từng nấc: mỗi cú dòng dài hơn co lại nhường lối cho dòng ngắn lách vòng bên phải vượt lên một nấc, hai cú thì thành bậc thang ngắn tới dài",
  spec: soCay(950, {
    ten: { ty: "9S -2.4, 14L -2.4, 18F 1.9, 20L 1.9, 27S -2.2, 29L -2.2, 33F 1.9, 36L 1.9, 48S 0", tx: "9S -1.7, 14L -1.7, 18F 0, 27S -1.8, 29L -1.8, 33F 0" },
    d1: { ty: "3L 0, 11S 2h, 18L 2h, 25O .93h, 28S 1h, 33L 1h, 40O -.1h, 47S 0", tx: "6S 5.8, 8.5L 5.8, 14S 0, 17L 0, 19.5O 6, 21.5L 6, 27S 0, 32L 0, 34.5O 5.4, 36.5L 5.4, 42S 0" },
    d2: { ty: "3L 0, 11S -1h, 33L -1h, 40O .12h, 47S 0", tx: "6S -1, 7L -1, 12S 0, 32L 0, 34.5O -1, 37L -1, 43S 0", d: "6S .4, 7L .4, 12S 0, 32L 0, 34.5O .4, 37L .4, 43S 0" },
    d3: { ty: "3L 0, 11S -1h, 18L -1h, 25O .12h, 32S 0", tx: "3L 0, 6O -1, 9L -1, 14S 0, 17L 0, 19.5O -1, 22L -1, 28S 0", d: "3L 0, 6O .55, 9L .55, 15S 0, 17L 0, 19.5O .55, 22L .55, 28S 0" },
  }),
  ve: VE,
};
