import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { lich } from "./calendar-alert.mjs";
import { nhac } from "./calendar-cloud.mjs";
const DAU = "M14.5 12a1.5 1.5 0 1 0 0-3a1.5 1.5 0 0 0 0 3Z", VAI = "m16.6011,17h-4.2021c-.4067,0-.7905-.1987-1.0273-.5317-.2324-.3276-.293-.7476-.1621-1.123.4883-1.4023,1.8105-2.3452,3.2905-2.3452s2.8022.9429,3.291,2.3457c.1304.375.0699.7949-.1625,1.1226-.2368.333-.6208.5316-1.0275.5316Z";
// Tờ lịch của Fill Duo vẽ nguyên tấm, chỗ khuyết hoàn toàn do khoảng hở 1,5 đi theo người khoét ra, nên tờ lịch nhấc lên không lộ bậc ở mép khuyết.
const TO = "M1.5 5.5V13.75A2.75 2.75 0 0 0 4.25 16.5H13.75A2.75 2.75 0 0 0 16.5 13.75V5.5Z";
// Khe 0,9 đi theo đầu, như file-user: lúc cúi, vai khuyết ra theo đầu nên hai mảng không dính thành khối.
const nguoi = (c) => khoet(den("dau", "M12.1 10.5a2.4 2.4 0 0 0 4.8 0z"), mang("vai", VAI, c), "v") + mang("dau", DAU, c);
const vien = (p, d) => den(p, d, 'stroke="#000" stroke-width="3" stroke-linejoin="round"');
const DUR = 900, T = 312;
export default {
  y: "Người rụt vai cúi thấp rồi đứng phắt dậy, đầu đội tờ lịch tung lên dọc hai khoen treo, tờ lịch rơi về đè đầu người nhún xuống một cái rồi cả hai đứng yên",
  spec: spec(DUR, {
    dau: { o: "14.5 10.5", ty: `165O 1.3, 220L 1.3, 385G -.8, 455L -.8, 650S .85, 805G 0`, tx: "165O -.3, 220L -.3, 385G 0" },
    vai: { o: "14.5 17", sy: "165O 1.03, 220L 1.03, 385G .95, 455L .95, 660S .93, 805G 1", sx: "165O .96, 220L .96, 385G 1.02, 455L 1.02, 660S 1.02, 805G 1", ty: "165O .35, 220L .35, 385G 0" },
    ...nhac(DUR, { xuong: `${T}L 0, ${T + 130}O -.95, ${T + 160}L -.95, 650S .55, 805G 0`, goc: `${T}L 0, ${T + 130}O -3.4, ${T + 160}L -3.4, 650S .8, 805G 0`, ngang: `${T}L 0, ${T + 130}O -.3, ${T + 160}L -.3, 650S .08, 800G 0` }),
  }, { tron: true }),
  ve: lich({ day: 8.8921, to: TO, ho: vien("dau", DAU) + vien("vai", VAI) + den("dau", "M14.5 10.5H18V14.1H14.5z") }, nguoi),
};
