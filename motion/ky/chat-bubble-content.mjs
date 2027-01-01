import { spec, net, mang, khoet, AN } from "./_dung.mjs";
const KHUNG = "M18.3333 3.6667H5.6667C4.1933 3.6667 3 4.86 3 6.3333V21.6667L8 17.6667H18.3333C19.8067 17.6667 21 16.4733 21 15V6.3333C21 4.86 19.8067 3.6667 18.3333 3.6667Z";
const THAN = "M5.6667 2.6667C3.6411 2.6667 2 4.3077 2 6.3333V21.6667C2 22.0511 2.2203 22.4015 2.5668 22.568 2.9133 22.7345 3.3245 22.6877 3.6247 22.4476L8.3508 18.6667H18.3333C20.3589 18.6667 22 17.0256 22 15V6.3333C22 4.3077 20.3589 2.6667 18.3333 2.6667H5.6667Z";
const D1 = "M7.6667 8.3333H16.3333", D2 = "M7.6667 13H13.3333", BUOC = 4.6667;
export const DUR = 900;
// Dòng dưới ngắn hơn dòng trên: nét dài đủ, cuộn bớt chừng này lúc còn ở dưới (máy chạy nhân d với 1,01).
export const NGAN = 0.3462 / 1.01;
/** Cuộn một dòng: cũ (m1) nhích lên rút hết, dòng dưới (m2) leo lên chỗ dòng trên và dài ra, dòng mới (m3) mọc ở dưới. Hai dòng nghỉ (yen) hiện lại khi mọi thứ đã trùng chỗ. */
export const cuon = ({ than, m1, m2, m3, mat, moc }) => {
  const dong = `0L 0, 1L 1, ${DUR - 4}L 1, ${DUR - 3}L 0`, o = "3 21.6667";
  return spec(DUR, {
    than: { o, ...than }, yen: { o, up: "than", op: `0L 1, 1L 0, ${DUR - 4}L 0, ${DUR - 3}L 1` },
    m1: { o, up: "than", ...m1, op: `0L 0, 1L 1, ${mat}L 1, ${mat + 1}L 0` },
    m2: { o, up: "than", ...m2, op: dong },
    m3: { o, up: "than", ...m3, op: `0L 0, ${moc}L 0, ${moc + 1}L 1, ${DUR - 4}L 1, ${DUR - 3}L 0` },
  }, { tron: true });
};
const dong = (c) => net("yen", D1, c) + net("yen", D2, c) + net("m1", D1, c, AN) + net("m2", D1, c, AN) + net("m3", D2, c, AN);
const lo = (dong(1)).replaceAll("currentColor", "#000");
export default {
  y: "Bong bóng nhún xuống, dòng mới bật ra ở dưới đẩy dòng cũ cuộn lên một nấc, dòng trên cùng rút mất như đoạn chat trôi, bong bóng bị hất nảy lên rồi yên",
  spec: cuon({
    mat: 283, moc: 291,
    m1: { ty: "150O .5, 180L .5, 290G -1.8", d: "150L 0, 284G .93" },
    m2: { ty: `0L ${BUOC}, 150O ${BUOC + 0.6}, 190L ${BUOC + 0.6}, 440G -.6, 490L -.6, 640G .15, 770G 0`, d: `0L ${NGAN}, 210L ${NGAN}, 480G 0` },
    m3: { ty: "0L 1.6, 291L 1.6, 470O -.5, 510L -.5, 660G .15, 780G 0", d: "0L .93, 291L .93, 520O 0" },
    than: { ty: "150O .9, 200L .9, 420G -1.6, 480L -1.6, 640F .5, 780G 0", r: "150O 1.5, 200L 1.5, 420G -2.6, 480L -2.6, 640G .8, 780G 0" },
  }),
  ve: {
    outline: net("than", KHUNG) + dong(2),
    "outline-duo": mang("than", KHUNG, 2, 'opacity=".3"') + net("than", KHUNG) + dong(1),
    fill: khoet(lo, mang("than", THAN)),
    "fill-duo": mang("than", THAN, 2, 'opacity=".4"') + dong(1),
  },
};
