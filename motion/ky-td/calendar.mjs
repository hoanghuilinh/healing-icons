import { spec } from "./_td.mjs";
import goc from "../ky/calendar.mjs";
// Treo ở giữa nóc (12; 1,7). Cú giật ở 420 ms: khoen đứng lại, tờ lịch còn trĩu thêm một chút nên khoen vươn dài, năm chấm ngày nẩy ra.
const NGAY = [[7.6667, 13], [12, 13], [16.3333, 13], [7.6667, 17], [12, 17]];
const ngay = Object.fromEntries(NGAY.map(([x, y], i) => { const a = 420 + i * 28, b = 760 + i * 28; return [`n${i}`, { o: `${x} ${y}`, up: "khung", s: `1L 0, ${a}L 0, ${a + 130}P 1, ${b}L 1, ${b + 120}G 0`, op: `${a - 1}L 0, ${a}L 1, ${b + 119}L 1, ${b + 120}L 0` }]; }));
export default {
  y: "Tờ lịch treo tường bị hất bổng lên, rơi xuống thì hai khoen giữ giật lại làm các ngày nẩy ra, rồi cả tờ đu quanh chỗ treo hai nhịp nhỏ dần, các ngày thu về",
  spec: spec(1080, {
    root: { o: "12 1.6667", ty: "100L 0, 270O -3.5, 290L -3.5, 420F 0", r: "100L 0, 290S -6, 560S 12, 765S -6, 950S 0" },
    khung: { o: "12 4.3333", ty: "100S .9, 230O 0, 420L 0, 475O 1.3, 640G 0" },
    ...ngay,
  }),
  ve: goc.ve,
};
