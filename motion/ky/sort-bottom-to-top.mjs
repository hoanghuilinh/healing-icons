import { spec, net, mo } from "./_dung.mjs";
import { k60 } from "./repeat-2.mjs";
// ===== sort-bottom-to-top: ba dòng bằng nhau đổi chỗ thật (dưới lên đầu, hai dòng kia tụt một nấc), lượt kết thúc là dừng luôn vì hình trùng hình nghỉ. =====
const HANG = 6.3333, Y = [5.6667, 12, 18.3333], moc = (k) => Object.fromEntries(Object.entries(k).map(([a, v]) => [a, /^o$/.test(a) ? v : k60(v.replace(/(-?[\d.]+)h/g, (_, n) => +(n * HANG).toFixed(4)))]));
/** Mốc viết bằng số khung 60 Hz; trong ty, số kèm chữ h là số hàng (6,3333). ten: mũi tên (gốc ở tâm vòng cung); d1, d2, d3: dòng trên, giữa, dưới; d: dòng rụt đầu phải. */
export const doiHang = (dur, { ten, d1, d2, d3 }) => spec(dur, { ten: { o: "8.6667 12", ...moc(ten) }, ...Object.fromEntries([d1, d2, d3].map((k, i) => ["d" + (i + 1), { o: `18.6667 ${Y[i]}`, ...moc(k) }])) }, { tron: true });
const dong = (c) => Y.map((y, i) => net("d" + (i + 1), `M15.6667 ${y}H21.6667`, c)).join("");
// Đoạn gập diện tích 0 nới khung bao cho nét nghiêng khỏi răng cưa.
const ten = (c) => net("ten", "M9 8.6667 12 5.6667 9 2.6667", c) + net("ten", "M12 5.6667h-3.3333c-3.4973 0-6.3333 2.836-6.3333 6.3333h0c0 3.4973 2.836 6.3333 6.3333 6.3333h2.3333", c);
export const VE = { outline: ten(2) + dong(1), "outline-duo": ten(1) + dong(1), fill: ten(2) + dong(1), "fill-duo": mo(0.4, dong(2)) + ten(1) };
export default {
  y: "Mũi tên ngả về lấy đà, đuôi hích dòng dưới cùng dựng đứng dậy, rồi vung lên: dòng dưới lách dọc mép phải vượt lên đầu, hai dòng kia co người nhường lối tụt xuống một nấc, dòng mới nằm ập xuống hàng đầu",
  spec: doiHang(950, {
    ten: { r: "8S -20, 11L -20, 25S 5, 30L 5, 42S -1.5, 51S 0" },
    d3: { r: "7L 0, 15S -90, 21L -90, 32S -184, 40S -180", tx: "7L 0, 15S 3, 21L 3, 30S 0", ty: "9L 0, 26S -2.07h, 32S -1.93h, 41S -2h" },
    d1: { d: "3L 0, 11S .53, 22L .53, 33S 0", ty: "14L 0, 26S 1.06h, 31L 1.06h, 35O 1.12h, 44S 1h" },
    d2: { d: "3L 0, 11S .53, 20L .53, 31S 0", ty: "11L 0, 22S 1.05h, 32L 1h, 37O 1.09h, 46S 1h" },
  }),
  ve: VE,
};
