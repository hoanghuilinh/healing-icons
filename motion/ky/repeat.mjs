import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { gon, hienDong, yenNghi } from "./arrow-trend-down.mjs";
import { nhanMoc } from "./arrows-cross.mjs";
import { k60 } from "./repeat-2.mjs";
const Q = (Math.PI / 2) * 2.6667, THEM = 1.5, LD = 3.3333 + Q + 1 + THEM, LT = 11.7;
/** Cung góc dưới trái của đuôi, viết bằng điểm cách nhau 9 độ (Chromium duỗi mỗi khúc cung có nét đứt thành đoạn thẳng). */
const GOC = "L" + Array.from({ length: 10 }, (_, i) => { const g = ((180 - 9 * (i + 1)) * Math.PI) / 180; return `${+(5.6667 + 2.6667 * Math.cos(g)).toFixed(2)} ${+(15.6667 + 2.6667 * Math.sin(g)).toFixed(2)}`; }).join(" ");
/**
 * ngoam: mũi đi sang trái bao nhiêu (chạm đuôi ở 4,01); ne: đuôi rút ngược lên theo khung (âm là thò ra, tối đa 1,5); ha: hai cánh há thêm (độ, âm là khép); vong: kênh cả khung;
 * duoi: false khi bản tự do tự vẽ đuôi.
 */
export const dop = (dur, { ngoam, ne, ha, vong }) => {
  const op = hienDong(dur), up = "vong", tx = nhanMoc(ngoam, -1), o = { o: "10.6773 18.3333", up, tx, op };
  const d0 = THEM / LD / 1.01, c0 = (1 - 7.7527 / LT) / 1.01;
  return {
    yen: yenNghi(dur), vong, nen: vong, giua: { o: "12 12", up, op }, ...(ne ? { duoi: { o: "12 12", up, op, d: `0L ${+d0.toFixed(4)}, ${nhanMoc(ne, 1 / LD / 1.01, d0)}` } } : {}),
    than: { o: "12 12", up, op, d: `0L ${+c0.toFixed(4)}, ${nhanMoc(ngoam, -1 / LT / 1.01, c0)}` }, ca: { ...o, r: nhanMoc(ha, -1) }, cb: { ...o, r: ha },
  };
};
const YC = "M6.6667 18.3333h-1c-1.4733 0-2.6667-1.1933-2.6667-2.6667V8.3333c0-1.4733 1.1933-2.6667 2.6667-2.6667H18.3333c1.4733 0 2.6667 1.1933 2.6667 2.6667v7.3333c0 1.4733-1.1933 2.6667-2.6667 2.6667h-7.656", YM = "M14 15 10.6773 18.3227 14 21.6467";
const TC = "M18.3333 19.3333h-6.9893c-.552 0-1-.448-1-1s.448-1 1-1h6.9893c.9187 0 1.6667-.748 1.6667-1.6667V8.3333c0-.9187-.748-1.6667-1.6667-1.6667H5.6667c-.9187 0-1.6667.748-1.6667 1.6667v7.3333c0 .9187.748 1.6667 1.6667 1.6667h1c.552 0 1 .448 1 1s-.448 1-1 1h-1c-2.0227 0-3.6667-1.644-3.6667-3.6667V8.3333c0-2.0227 1.644-3.6667 3.6667-3.6667H18.3333c2.0227 0 3.6667 1.644 3.6667 3.6667v7.3333c0 2.0227-1.644 3.6667-3.6667 3.6667Z";
const TM = "M14 22.6467c-.256 0-.512-.0973-.7067-.2933l-3.3227-3.324c-.3907-.3907-.3907-1.024 0-1.4147l3.3227-3.3227c.3907-.3907 1.024-.3907 1.4147 0s.3907 1.024 0 1.4147l-2.616 2.616 2.616 2.616c.3907.3907.3907 1.024 0 1.4147-.1947.1947-.4507.2933-.7067.2933Z";
/** duoi(c): cách vẽ đuôi riêng (bản tự do). */
export const veDop = (duoi = (c) => net("duoi", `M3 12.33V15.67${GOC}H${6.67 + THEM}`, c, AN)) => {
  const phang = (s) => s.replace('linecap="round"', 'linecap="butt"');
  // Chỗ nối đầu phẳng, chỉ gối 0,1 nên mép nét không bị tô hai lần; đầu kia của thân chìm dưới đỉnh mũi.
  const than = (c) => phang(net("giua", `M3 12.43V8.33A2.67 2.67 0 0 1 5.67 5.67H18.33A2.67 2.67 0 0 1 21 8.33V15.67A2.67 2.67 0 0 1 18.33 18.33`, c, AN) + net("than", "M18.43 18.33H6.73", c, AN)) + duoi(c), mui = net("ca", "M10.6773 18.3333 14 15", 1, AN) + net("cb", "M10.6773 18.3333 14 21.6467", 1, AN);
  return {
    outline: net("yen", YC, 2) + than(2) + net("yen", YM) + mui,
    "outline-duo": mang("nen", "M3 8.3333C3 6.8606 4.1939 5.6667 5.6667 5.6667H18.3333C19.8061 5.6667 21 6.8606 21 8.3333V16C21 17.4728 19.8061 18.6667 18.3333 18.6667H5.6667C4.1939 18.6667 3 17.4728 3 16V8.3333Z", 2, 'opacity=".3"') + net("yen", YC) + than(1) + net("yen", YM) + mui,
    fill: mang("yen", TC, 2) + than(2) + mang("yen", TM) + mui, "fill-duo": mo(0.4, mang("yen", TC, 2), than(2)) + mang("yen", TM) + mui,
  };
};
const DUR = 1000;
export default {
  y: "Mũi tên đớp đuôi mình: há miệng chồm tới, đuôi giật mình rụt tuốt lên thành khung nên đớp hụt, đuôi vừa thò ra lại thì cú sau ngoạm trúng, khung liền mạch phồng lên, rồi đuôi giật tuột ra, mũi bật lùi và cả hai về chỗ",
  spec: spec(DUR, dop(DUR, {
    ngoam: k60("7S -2.2, 9L -2.2, 13S 3.9, 17L 3.9, 24S -2, 27L -2, 31F 3.9, 39L 3.9, 44O -2.2, 56S 0"), ne: k60("7S -1, 10.5L -1, 15O 6.4, 19L 6.4, 26S -.2, 32L 0, 39L 0, 43O 5.4, 54S 0"),
    ha: k60("7S 16, 10L 16, 15S -10, 19S 0, 24S 16, 27L 16, 32S -14, 39L -14, 44O 12, 54S 0"),
    vong: { o: "12 12", s: k60("7S .97, 14S 1, 24S .97, 31S .96, 36O 1.1, 39L 1.1, 44S .95, 55S 1"), tx: k60("39L 0, 44O .6, 55S 0") },
  }), { tron: true }),
  ve: veDop(),
};
