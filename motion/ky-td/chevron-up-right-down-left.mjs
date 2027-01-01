import goc, { hoa } from "../ky/chevron-up-right-down-left.mjs";
export default {
  y: "Bốn dấu là bốn cánh hoa: khép chụm thành nụ kín, nụ căng tròn, rồi cánh trên, phải, dưới, trái bật ra từng cái một quanh vòng như đồng hồ, văng khỏi khung chờ nhau, nở đủ rồi cùng thu về",
  spec: hoa(1080, {
    vao: { tien: "140S 2, 310S -3", m: "140S 10, 300S 0" }, khep: 310, phong: "310L 0, 405S 20",
    no: [405, 465, 525, 585], nua: (T) => ({ tien: `195S 5.4, ${770 - T}L 5.4, ${940 - T}S -.5, ${1050 - T}G 0`, m: `115S 27, ${760 - T}L 27, ${940 - T}S -7, ${1055 - T}G 0` }),
  }),
  ve: goc.ve,
};
