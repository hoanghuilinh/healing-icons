import { spec, net, mang, khoet, den } from "./_dung.mjs";
const SET = "M9.6667 10.25L7 10.25L9.25 6.75L8.3333 9.75L11 9.75L8.75 13.25Z";
const SETT = "M11.63 10.156l-2.25 3.5a.75.75 0 0 1-1.347-.625L8.653 11H7a.75.75 0 0 1-.63-1.156l2.25-3.5a.75.75 0 0 1 1.348.625L9.346 9H11a.75.75 0 0 1 .63 1.156";
const MAT = "M9 3.75a6.25 6.25 0 1 0 0 12.5a6.25 6.25 0 1 0 0-12.5", MATT = "M9 3a7 7 0 1 0 0 14a7 7 0 1 0 0-14", MATF = "M8.25 3.042C4.742 3.417 2 6.393 2 10c0 3.86 3.14 7 7 7s7-3.14 7-7c0-3.606-2.742-6.583-6.25-6.958z";
const NUT = "M6.75 1.25H11.25", TRU = "M9 1.25V3.75", CANH = "M14.25 2.75L16.25 4.75", CANHT = "M16.25 5.5a.75.75 0 0 1-.53-.22l-2-2a.75.75 0 1 1 1.06-1.06l2 2a.75.75 0 0 1-.53 1.28";
const TRUD = "M8.25 1.5h1.5v1.5415c-.2466-.0264-.4965-.0415-.75-.0415s-.5034.0151-.75.0415z", TRUT = "M8.25 1.5h1.5V3.6h-1.5z";
const DUR = 880, T = 330, B = 520;
// Nút trượt dọc cuống, cuống ngắn lại đúng bấy nhiêu nên không đâm vào lòng mặt đồng hồ.
const NHAN = [[140, "O", 0.4], [215, "L", 0.4], [T, "F", 0], [T + 80, "O", -0.75], [T + 215, "G", 0.15], [T + 330, "G", 0]];
const nut = (f) => NHAN.map(([t, e, v]) => `${t}${e} ${f(v).toFixed(4)}`).join(", ");
export default {
  y: "Nút bấm lún xuống nạp, tia sét co lên ngả ra sau, rồi nút nhả và tia sét đánh thẳng xuống một nhát mạnh, giật thêm một nhát nhẹ, cả đồng hồ dội xuống xoay lắc, hai nút nảy ra theo quán tính",
  spec: spec(DUR, {
    than: { o: "9 10", ty: `140O .15, 215L .15, ${T}L 0, ${T + 85}O .85, ${B}G .1, ${B + 80}O .35, 760G 0`, r: `${T}L 0, ${T + 85}O -8, ${B}G 1, ${B + 80}O -2.5, 790G 0` },
    set: { o: "9 10", up: "than", ty: `140O -1.15, 215L -1.15, ${T}F .4, ${T + 90}O -.35, ${B}F .3, 720G 0`, r: `140O 11, 215L 11, ${T}F -2, ${T + 90}O 5, ${B}F 0`, s: `140O .82, 215L .82, ${T}F 1.08, ${T + 90}O .95, ${B}F 1.05, 720G 1` },
    nut: { o: "9 1.25", up: "than", ty: nut((v) => v) },
    tru: { o: "9 4.5", up: "than", sy: nut((v) => (4 - v) / 4) },
    trud: { o: "9 3", up: "than", sy: nut((v) => (1.5 - v) / 1.5) },
    canh: { o: "15.25 3.75", up: "than", tx: `${T + 10}L 0, ${T + 95}O .5, ${T + 230}G -.1, ${T + 350}G 0`, ty: `${T + 10}L 0, ${T + 95}O -.5, ${T + 230}G .1, ${T + 350}G 0` },
  }, { tron: true }),
  ve: {
    outline: net("nut", NUT) + net("tru", TRU) + net("than", MAT) + net("canh", CANH) + mang("set", SET, 2) + net("set", SET, 2),
    "outline-duo": mang("than", MAT, 2, 'opacity=".3"') + net("nut", NUT) + net("tru", TRU) + net("than", MAT) + net("canh", CANH) + mang("set", SET) + net("set", SET),
    fill: mang("canh", CANHT, 2) + net("nut", NUT) + mang("trud", TRUT) + khoet(den("set", SETT), mang("than", MATF)),
    "fill-duo": mang("than", MATT, 2, 'opacity=".4"') + mang("canh", CANHT) + mang("set", SETT) + net("nut", NUT) + mang("trud", TRUD),
  },
};
