import { spec, net, mang, mo, AN } from "./_dung.mjs";
const KHUNG = "M21 9V6.3333C21 4.8613 19.8067 3.6667 18.3333 3.6667H5.6667C4.1933 3.6667 3 4.8613 3 6.3333V21.6667L8 17.6667H13";
const NEN = "M18.3333 3.6667H5.6667C4.1933 3.6667 3 4.86 3 6.3333V21.6667L8 17.6667H14V13.6667C14 11.6416 15.6416 10 17.6667 10H21V6.3333C21 4.86 19.8067 3.6667 18.3333 3.6667Z";
const THAN = "M2 6.3333C2 4.3077 3.6411 2.6667 5.6667 2.6667H18.3333C20.3589 2.6667 22 4.3077 22 6.3333V10H17.6667C15.6423 10 14 11.6412 14 13.6667V18.6667H8.3508L3.6247 22.4476C3.3245 22.6877 2.9133 22.7345 2.5668 22.568 2.2203 22.4015 2 22.0511 2 21.6667V6.3333Z";
const CO = "M22.3333 13H17.6667C17.2987 13 17 13.2985 17 13.6667V16.3333C17 16.7015 17.2987 17 17.6667 17H22.3333C22.7013 17 23 16.7015 23 16.3333V13.6667C23 13.2985 22.7013 13 22.3333 13Z", COT = "M17 21.6667V16.3333";
const COT_CO = "M17.6667 12C16.7465 12 16 12.7461 16 13.6667V16.3333 21.6667C16 22.2189 16.4477 22.6667 17 22.6667 17.5523 22.6667 18 22.2189 18 21.6667V18H22.3333C23.2535 18 24 17.2539 24 16.3333V13.6667C24 12.7461 23.2535 12 22.3333 12H17.6667Z";
export const DUR = 900, DAI = 5.3333;
const HIEN = `0L 0, 1L 1, ${DUR - 4}L 1, ${DUR - 3}L 0`, TAT = `0L 1, 1L 0, ${DUR - 4}L 0, ${DUR - 3}L 1`;
const moi = (s, f) => s.split(",").map((x) => { const [m, v] = x.trim().split(" "); return `${m} ${+f(+v).toFixed(4)}`; }).join(", ");
const cong = (a, b) => { const v = b.split(",").map((x) => +x.trim().split(" ")[1]); let i = 0; return moi(a, (x) => x + v[i++]); };
/** Cờ cuộn quanh cán rồi bung. dai: bề dài lá cờ (1 là đủ); phat: góc mép ngoài hất (âm là lên); cay: góc cả cây quanh chân cán. phat và cay phải cùng mốc, cùng đường cong. */
export const bung = ({ dai, phat, cay, nhac, than }) => {
  const o = "17 21.6667", co = { o, r: cong(phat, cay), k: phat, ty: nhac };
  return spec(DUR, {
    than: { o: "3 21.6667", ...than }, cot: { o, r: cay, ty: nhac, op: HIEN }, yen: { o, op: TAT },
    co, goc: { o: "17 15", up: "co", op: HIEN }, vien: { o: "17 15", up: "co", sx: dai, op: HIEN }, mep: { o: "17 15", up: "co", tx: moi(dai, (v) => DAI * (v - 1)), op: HIEN }, nen: { o: "17 15", up: "co", sx: dai },
  }, { tron: true });
};
const bet = (s) => s.replace('linecap="round"', 'linecap="butt"');
// Lúc động lá cờ là khung ghép: cán, góc trong, hai cạnh dài co dãn theo bề ngang (nét vẫn dày 2), mép ngoài chỉ dời chỗ.
const dong = (c) => net("cot", "M17 21.6667V16", c, AN) + bet(net("goc", "M18 13H17.6667C17.2987 13 17 13.2985 17 13.6667V16.3333C17 16.7015 17.2987 17 17.6667 17H18", c, AN)) + bet(net("vien", "M17.6667 13H22.3333M17.6667 17H22.3333", c, AN)) + bet(net("mep", "M21.9333 13H22.3333C22.7013 13 23 13.2985 23 13.6667V16.3333C23 16.7015 22.7013 17 22.3333 17H21.9333", c, AN));
const coNet = (c) => net("yen", COT, c) + net("yen", CO, c) + dong(c), coTo = (c) => mang("nen", CO, c) + mang("yen", COT_CO, c) + dong(c);
export default {
  y: "Lá cờ cuộn gọn quanh cán, rồi bung phật ra hết khổ, mép ngoài hất lên, luồng gió đẩy bong bóng ngửa quanh chóp đuôi, cờ phất thêm một cái rồi phẳng",
  spec: bung({
    dai: "190G .4, 245L .4, 405O 1, 640L 1",
    phat: "190G 8, 245L 8, 405O -9, 455L -9, 600G 5, 740G -1.5, 860G 0",
    cay: "190G 4, 245L 4, 405O -2, 455L -2, 600G 0, 740G 0, 860G 0",
    nhac: "190G .3, 245L .3, 405O -.4, 455L -.4, 600G .1, 740G 0",
    than: { r: "290G 0, 450O -6, 510L -6, 680G 1.2, 830G 0" },
  }),
  ve: {
    outline: net("than", KHUNG) + coNet(2),
    "outline-duo": mo(0.3, mang("than", NEN, 2), mang("nen", CO, 2)) + net("than", KHUNG) + coNet(1),
    fill: mang("than", THAN) + coTo(2),
    "fill-duo": mang("than", THAN, 2, 'opacity=".4"') + coTo(1),
  },
};
