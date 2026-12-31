import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { lich } from "./calendar-alert.mjs";
import { nhac } from "./calendar-cloud.mjs";
const DAU = "M19.3333 16a2 2 0 1 0 0-4a2 2 0 0 0 0 4Z", VAI = "m22.1348,22.6667h-5.6028c-.5423,0-1.054-.2649-1.3697-.7089-.3099-.4368-.3907-.9968-.2161-1.4973.6511-1.8697,2.414-3.1269,4.3873-3.1269s3.7363 1.2572,4.388,3.1276c.1739.5.0932 1.0599-.2167,1.4968-.3157.444-.8277.7088-1.37.7088Z";
// Tờ lịch của Fill Duo vẽ nguyên tấm, chỗ khuyết hoàn toàn do khoảng hở 1,5 đi theo người khoét ra, nên tờ lịch nhấc lên không lộ bậc ở mép khuyết.
const TO = "M2 7.3333V18.3333A3.6667 3.6667 0 0 0 5.6667 22H18.3333A3.6667 3.6667 0 0 0 22 18.3333V7.3333Z";
// Khe 0,9 đi theo đầu, như file-user: lúc cúi, vai khuyết ra theo đầu nên hai mảng không dính thành khối.
const nguoi = (c) => khoet(den("dau", "M16.1333 14a3.2 3.2 0 0 0 6.4 0z"), mang("vai", VAI, c), "v") + mang("dau", DAU, c);
const vien = (p, d) => den(p, d, 'stroke="#000" stroke-width="4" stroke-linejoin="round"');
const DUR = 900, T = 312;
export default {
  y: "Người rụt vai cúi thấp rồi đứng phắt dậy, đầu đội tờ lịch tung lên dọc hai khoen treo, tờ lịch rơi về đè đầu người nhún xuống một cái rồi cả hai đứng yên",
  spec: spec(DUR, {
    dau: { o: "19.3333 14", ty: `165O 1.7333, 220L 1.7333, 385G -1.0667, 455L -1.0667, 650S 1.1333, 805G 0`, tx: "165O -.4, 220L -.4, 385G 0" },
    vai: { o: "19.3333 22.6667", sy: "165O 1.03, 220L 1.03, 385G .95, 455L .95, 660S .93, 805G 1", sx: "165O .96, 220L .96, 385G 1.02, 455L 1.02, 660S 1.02, 805G 1", ty: "165O .4667, 220L .4667, 385G 0" },
    ...nhac(DUR, { xuong: `${T}L 0, ${T + 130}O -1.2667, ${T + 160}L -1.2667, 650S .7333, 805G 0`, goc: `${T}L 0, ${T + 130}O -3.4, ${T + 160}L -3.4, 650S .8, 805G 0`, ngang: `${T}L 0, ${T + 130}O -.4, ${T + 160}L -.4, 650S .1067, 800G 0` }),
  }, { tron: true }),
  ve: lich({ day: 11.8561, to: TO, ho: vien("dau", DAU) + vien("vai", VAI) + den("dau", "M19.3333 14H24V18.8H19.3333z") }, nguoi),
};
