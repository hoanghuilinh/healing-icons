import { spec, net, mang, mo } from "./_dung.mjs";
import { ghi } from "./square-dashed-download.mjs";
const GOC = { tt: "M3.6667 9V6.3333C3.6667 4.86 4.86 3.6667 6.3333 3.6667H9", tp: "M15 3.6667H17.6667C19.14 3.6667 20.3333 4.86 20.3333 6.3333V9", dp: "M20.3333 15V17.6667C20.3333 19.14 19.14 20.3333 17.6667 20.3333H15", dt: "M9 20.3333H6.3333C4.86 20.3333 3.6667 19.14 3.6667 17.6667V15" };
const NEN = "M17.6667 3.6667H6.3333C4.86 3.6667 3.6667 4.8667 3.6667 6.3333V17.6667C3.6667 19.1333 4.86 20.3333 6.3333 20.3333H17.6667C19.14 20.3333 20.3333 19.1333 20.3333 17.6667V6.3333C20.3333 4.8667 19.14 3.6667 17.6667 3.6667Z";
/** Khung quét: mỗi mốc [lúc, đường cong, bốn góc khép vào bao nhiêu]. Khép 2 thì các đầu nét chạm nhau thành một khung kín. */
export const quetKhung = (moc) => {
  const v = ghi(moc, (a) => a), am = ghi(moc, (a) => -a), co = ghi(moc, (a) => 1 - a / 8.3333), o = "12 12";
  return { tt: { o, tx: v, ty: v }, tp: { o, tx: am, ty: v }, dp: { o, tx: am, ty: am }, dt: { o, tx: v, ty: am }, nen: { o, s: co } };
};
/** Hai dòng chữ: mỗi mốc [lúc, đường cong, dời ngang, dời dọc, còn dài bao nhiêu]. */
export const docChu = (m1, m2) => Object.fromEntries([["c1", 9.6667, 8, m1], ["c2", 14.3333, 4.3333, m2]].map(([n, y, dai, m]) => [n, { o: `8 ${y}`, tx: ghi(m, (x) => x), ty: ghi(m, (x, z) => z), d: ghi(m, (x, z, l) => 1 - l / dai) }]));
const goc = (c) => Object.entries(GOC).map(([n, d]) => net(n, d, c)).join("");
const chu = (c) => net("c1", "M8 9.6667h8", c) + net("c2", "M8 14.3333h4.3333", c);
export default {
  y: "Bốn góc khung khép vào thành một ô kín như máy quét, hai dòng chữ thu gọn rồi được đọc ra lần lượt, khung bật mở quá một chút rồi về chỗ",
  spec: spec(920, {
    ...quetKhung([[125, "O", -0.7], [310, "S", 2], [455, "L", 2], [590, "O", -2], [625, "L", -2], [770, "G", 0.3], [890, "G", 0]]),
    // Lúc khung còn khép, dòng đầu chỉ dài 6,6 để cách khung từ 0,8; khung mở (455 ms) rồi mới dài hết và dạt trái.
    ...docChu([[90, "L", 0, 0, 8], [290, "S", 1, 0.3, 2.4], [305, "L", 1, 0.3, 2.4], [430, "O", 0.85, 0.2, 6.6], [470, "L", 0.85, 0.2, 6.6], [620, "G", -0.6, -0.6, 8], [770, "G", 0.1, 0, 8], [890, "G", 0, 0, 8]], [[70, "L", 0, 0, 4.3333], [270, "S", 1, -0.3, 1.4], [375, "L", 1, -0.3, 1.4], [485, "O", 0.7, -0.2, 4], [620, "G", -0.6, 0.6, 4.3333], [780, "G", 0.1, 0, 4.3333], [900, "G", 0, 0, 4.3333]]),
  }, { tron: true }),
  ve: { outline: chu(2) + goc(1), "outline-duo": mang("nen", NEN, 2, 'opacity=".3"') + chu(1) + goc(1), fill: chu(2) + goc(1), "fill-duo": chu(1) + mo(0.4, goc(2)) },
};
