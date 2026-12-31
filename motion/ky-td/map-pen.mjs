import { spec } from "./_td.mjs";
import { viet, veBut, PHAI, DAY } from "../ky/map-pen.mjs";
import { giay } from "../ky/map-check.mjs";
const DUR = 980, B = viet({ T0: 180, T1: 570, x: 12.6, rong: 7, day: 23.6, cao: 1.3, goc: [6, 42], nhac: [[115, "O", 0, -2, 8]], thu: [575, 655], ve: [[655, "L", 4.93, 1.27, -36], [825, "G", -0.4, 0.3, 3], [930, "G", 0, 0, 0]] });
export default {
  y: "Bút nhấc bổng lên rồi viết một gợn nét thật dài dưới góc bản đồ, tờ giấy chạy lùi hai nấc dài dưới ngòi bút như trên máy chữ, viết xong bút nhấc về và tờ giấy trượt vọt trở lại chỗ cũ",
  spec: spec(DUR, {
    ...giay(DUR, { cham: 20, keo: [-3.4, 0], nghieng: -3, quanh: "12 24", gap: 0.12, sau: 0.1, neo: 0.5, tre: 12, cho: 2, phai: PHAI, day: DAY, nhip: [[130, "O", -0.35], [185, "L", -0.35], [310, "O", 0.3], [370, "L", 0.3], [480, "O", 1], [635, "L", 1], [800, "G", -0.12], [895, "G", 0]], rut: { phai: "0L 0, 110O 1.2, 320G 2.2, 430L 2.2, 560G .5, 800G 0", day: "0L 0, 90O 1.9, 220L 1.9, 340G 0" } }),
    but: B.but, muc: B.muc,
  }, { tron: true }),
  ve: veBut(B.net),
};
