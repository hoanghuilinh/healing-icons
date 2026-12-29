import { spec, net } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { ghi } from "./square-dashed-download.mjs";
import { lich, treo } from "./calendar-alert.mjs";
const DAU = "M17.25 14.75L14.75 17.25L12.25 14.75", CUONG = "M14.75 17V12.25";
const TO = "m10.6592,16.3408c-.8774-.877-.8774-2.3047,0-3.1816.4248-.4253.9897-.6592,1.5908-.6592.084,0,.1675.0044.25.0137v-.2637c0-1.2407,1.0093-2.25,2.25-2.25.7104,0,1.3373.3374,1.75.8533v-5.3533H1.5v8.25c0,1.5186,1.2307,2.75,2.75,2.75h6.5684l-.1592-.1592Z";
const DUR = 900, T = 350;
// [lúc, đường cong, đầu tên dời, đuôi dời]: thân đổi chiều dài thật nên nét vẫn đủ dày. Đầu tên và mép phải chạm 18: lúc động giữ lùi vào 0,12.
const MOC = [[2, "L", -0.12, -0.12], [185, "O", -2.2, -0.95], [225, "L", -2.2, -0.95], [T, "F", -0.12, -0.12], [T + 90, "O", -0.12, 1.3], [T + 130, "L", -0.12, 1.3], [T + 300, "G", -0.4, -0.35], [800, "G", -0.12, -0.12], [DUR - 100, "L", -0.12, -0.12], [DUR - 1.4, "L", -0.12, -0.12], [DUR - 0.7, "L", 0, 0]].filter((m, i, a) => !i || m[0] > a[i - 1][0]);
// ten1 là khoảng hở phụ đi nửa đường, lấp mũi nhọn giữa góc khuyết của tờ lịch và khoảng hở đi theo mũi tên.
const TX = `2L -.12, ${DUR - 1.4}L -.12, ${DUR - 0.7}L 0`;
export default {
  y: "Mũi tên co mình nhấc lên rồi rơi mạnh xuống, sức rơi ghì góc phải tờ lịch chúc xuống, khoen phải bị kéo dài còn khoen trái giữ lại, rồi tờ lịch bật về",
  spec: spec(DUR, {
    ten: { o: "14.75 17", ty: ghi(MOC, (a) => a), tx: TX }, ten1: { o: "14.75 17", ty: ghi(MOC, (a) => a / 2) }, cuong: { o: "14.75 17", ty: ghi(MOC, (a) => a), tx: TX, d: ghi(MOC, (a, b) => (b - a) / 4.75) },
    ...treo(DUR, { goc: `${T}L 0, ${T + 115}O 5, ${T + 145}L 5, ${T + 300}S -1.3, ${T + 430}S 0`, xuong: `${T}L 0, ${T + 115}O .55, ${T + 145}L .55, ${T + 300}S -.12, ${T + 430}S 0`, ngang: `${T}L 0, ${T + 115}O .15, ${T + 145}L .15, ${T + 300}S 0` }),
  }, { tron: true }),
  ve: lich({ canh: 9.4221, day: 9.4211, to: TO, ho: netDen("ten", DAU, 4.3) + netDen("ten1", DAU, 4.2) + netDen("cuong", CUONG, 4.3) }, (c) => net("ten", DAU, c) + net("cuong", CUONG, c)),
};
