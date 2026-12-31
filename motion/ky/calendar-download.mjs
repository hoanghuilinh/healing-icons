import { spec, net } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { ghi } from "./square-dashed-download.mjs";
import { lich, treo } from "./calendar-alert.mjs";
const DAU = "M23 19.6667L19.6667 23L16.3333 19.6667", CUONG = "M19.6667 22.6667V16.3333";
const TO = "m14.2123,21.7877c-1.1699-1.1693-1.1699-3.0729,0-4.2421.5664-.5671 1.3196-.8789,2.1211-.8789.112,0,.2233.0059.3333.0183v-.3516c0-1.6543,1.3457-3,3-3 .9472,0,1.7831.4499,2.3333 1.1377v-7.1377H2v11c0,2.0248,1.6409,3.6667,3.6667,3.6667h8.7579l-.2123-.2123Z";
const DUR = 900, T = 350;
// [lúc, đường cong, đầu tên dời, đuôi dời]: thân đổi chiều dài thật nên nét vẫn đủ dày. Đầu tên và mép phải chạm 24: lúc động giữ lùi vào 0,12.
const MOC = [[2, "L", -0.16, -0.16], [185, "O", -2.9333, -1.2667], [225, "L", -2.9333, -1.2667], [T, "F", -0.16, -0.16], [T + 90, "O", -0.16, 1.7333], [T + 130, "L", -0.16, 1.7333], [T + 300, "G", -0.5333, -0.4667], [800, "G", -0.16, -0.16], [DUR - 100, "L", -0.16, -0.16], [DUR - 1.4, "L", -0.16, -0.16], [DUR - 0.7, "L", 0, 0]].filter((m, i, a) => !i || m[0] > a[i - 1][0]);
// ten1 là khoảng hở phụ đi nửa đường, lấp mũi nhọn giữa góc khuyết của tờ lịch và khoảng hở đi theo mũi tên.
const TX = `2L -.16, ${DUR - 1.4}L -.16, ${DUR - 0.7}L 0`;
export default {
  y: "Mũi tên co mình nhấc lên rồi rơi mạnh xuống, sức rơi ghì góc phải tờ lịch chúc xuống, khoen phải bị kéo dài còn khoen trái giữ lại, rồi tờ lịch bật về",
  spec: spec(DUR, {
    ten: { o: "19.6667 22.6667", ty: ghi(MOC, (a) => a), tx: TX }, ten1: { o: "19.6667 22.6667", ty: ghi(MOC, (a) => a / 2) }, cuong: { o: "19.6667 22.6667", ty: ghi(MOC, (a) => a), tx: TX, d: ghi(MOC, (a, b) => (b - a) / 6.3333) },
    ...treo(DUR, { goc: `${T}L 0, ${T + 115}O 5, ${T + 145}L 5, ${T + 300}S -1.3, ${T + 430}S 0`, xuong: `${T}L 0, ${T + 115}O .7333, ${T + 145}L .7333, ${T + 300}S -.16, ${T + 430}S 0`, ngang: `${T}L 0, ${T + 115}O .2, ${T + 145}L .2, ${T + 300}S 0` }),
  }, { tron: true }),
  ve: lich({ canh: 12.5628, day: 12.5615, to: TO, ho: netDen("ten", DAU, 5.7333) + netDen("ten1", DAU, 5.6) + netDen("cuong", CUONG, 5.7333) }, (c) => net("ten", DAU, c) + net("cuong", CUONG, c)),
};
