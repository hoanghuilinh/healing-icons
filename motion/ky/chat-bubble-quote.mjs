import { spec, net, mang, khoet, den } from "./_dung.mjs";
/** Thân bong bóng vuông của họ chat-bubble-*, không khuyết góc: đường nét, khối Fill, khối Fill Duo. */
export const NET = "M18.3333 3.6667H5.6667c-1.4733 0-2.6667 1.1933-2.6667 2.6667v15.3333l5-4h10.3333c1.4733 0 2.6667-1.1933 2.6667-2.6667V6.3333c0-1.4733-1.1933-2.6667-2.6667-2.6667Z";
export const KHOI = "M18.3333 2.6667H5.6667c-2.0227 0-3.6667 1.644-3.6667 3.6667v15.3333c0 .384.22.7347.5667.9013.1373.0667.2853.0987.4333.0987.2227 0 .444-.0747.6253-.22l4.7253-3.78h9.9827c2.0227 0 3.6667-1.644 3.6667-3.6667V6.3333c0-2.0227-1.644-3.6667-3.6667-3.6667Z";
export const KHOID = "M5.6667 2.6667C3.6411 2.6667 2 4.3077 2 6.3333V21.6667C2 22.0511 2.2203 22.4015 2.5668 22.568C2.9133 22.7345 3.3245 22.6877 3.6247 22.4476L8.3508 18.6667H18.3333C20.3589 18.6667 22 17.0256 22 15V6.3333C22 4.3077 20.3589 2.6667 18.3333 2.6667H5.6667Z";
/** Bốn style: thân (bộ phận `than`) và dấu bên trong. phu(c): dấu bản nét, phut(c): dấu Fill Duo, lo: lỗ khoét bản Fill (dấu khai `up: "than"`). */
export const vuong = ({ phu, phut = phu, lo }) => ({
  outline: net("than", NET) + phu(2),
  "outline-duo": mang("than", NET, 2, 'opacity=".3"') + net("than", NET) + phu(1),
  fill: khoet(lo, mang("than", KHOI)),
  "fill-duo": mang("than", KHOID, 2, 'opacity=".4"') + phut(1),
});
/** Một dấu ngoặc kép, (x, y) là góc trên trái của ô vuông nhỏ. message-quote: y = 11, msg-quote: y = 12.3333. */
export const ngoacNet = (x, y) => `M${x} ${y}h2.6667v2h-2.6667v-2c0-2.3907.7973-3.4427 2.232-4`;
export const ngoacKhoi = (x, y) => `M${+(x + 3.6667).toFixed(4)} ${+(y + 2).toFixed(4)}c0 .552-.448 1-1 1h-2.6667c-.552 0-1-.448-1-1v-2c0-2.604.912-4.1707 2.8693-4.932.5147-.2013 1.0933.056 1.2947.5693.2.5147-.056 1.0947-.5693 1.2947-.6707.26-1.328.6467-1.5307 2.068h1.6027c.552 0 1 .448 1 1v2Z`;
/** Hai dấu (bộ phận n1, n2) ở x = 7.6667 và 13.6667. */
export const haiNgoac = (y) => {
  const X = [7.6667, 13.6667], ve = (f) => X.map((x, i) => f(`n${i + 1}`, x)).join("");
  return { phu: (c) => ve((p, x) => net(p, ngoacNet(x, y), c)), phut: (c) => ve((p, x) => mang(p, ngoacKhoi(x, y), c)), lo: ve((p, x) => den(p, ngoacKhoi(x, y))) };
};
// Hai ngón nhấc lên lần lượt (n2 trễ 80 ms), rồi cùng gập xuống hai nhịp quanh gốc ngón.
const ngon = (x, d) => ({
  o: `${x} 13.6667`, up: "than",
  ty: `${90 + d}G .7, ${210 + d}O -1.1, 330L -1.1, 410G .5, 490G -.7, 575G .4, 710G -.1, 860G 0`,
  r: `${90 + d}G 5, ${210 + d}O -11, 330L -11, 410G 17, 490G -4, 575G 12, 710G -2, 860G 0`,
  sy: `${90 + d}G .95, ${210 + d}O 1.05, 330L 1.05, 410G .9, 490G 1.02, 575G .93, 710G 1`,
});
export default {
  y: "Hai dấu ngoặc nhấc lên lần lượt như hai ngón tay giơ lên làm dấu trích dẫn, rồi cùng gập xuống hai nhịp, mỗi nhịp giật bong bóng gật ngửa quanh đỉnh đuôi",
  spec: spec(900, {
    n1: ngon(9, 0), n2: ngon(15, 80),
    than: { o: "3 21.6667", r: "90L 0, 290G 1.5, 345L 1.5, 435O -5, 505G -1, 520L -1, 605O -3.6, 740G .6, 870G 0" },
  }),
  ve: vuong(haiNgoac(11.6667)),
};
