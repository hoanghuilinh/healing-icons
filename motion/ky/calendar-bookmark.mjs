import { spec } from "./_dung.mjs";
import { dai } from "./file-bookmark.mjs";
import { lich, treo } from "./calendar-alert.mjs";
const TO = "m14,15.6667c0-2.3893,1.944-4.3333,4.3333-4.3333h3.3333c.1141,0,.2213.0251.3333.0339v-4.0339H2v11c0,2.0248,1.6409,3.6667,3.6667,3.6667h8.3333v-6.3333Z";
const D = dai(20, 14.3333), DUR = 880, T = 330;
export default {
  y: "Dải đánh dấu cuộn rụt lên rồi thả tuột xuống dài hết cỡ, sức nặng của nó giật tờ lịch tụt xuống khỏi hai khoen treo, rồi dải co lên và tờ lịch bật về",
  spec: spec(DUR, {
    // [lúc, đường cong, đầu dải, đuôi]. Đáy và mép phải dải chạm 24: lúc động giữ lùi vào 0,12.
    ...D.bp(DUR, [[2, "L", 0, -0.16], [155, "O", -1.6667, -3.0667], [190, "L", -1.6667, -3.0667], [T, "F", -1.6667, -0.16], [T + 115, "O", -0.0667, -0.16], [T + 150, "L", -0.0667, -0.16], [T + 290, "G", -0.7333, -1], [730, "G", -0.16, -0.16], [878.6, "L", -0.16, -0.16], [879.3, "L", 0, 0]], "2L -.16, 878.6L -.16, 879.3L 0"),
    ...treo(DUR, { xuong: `${T + 5}L 0, ${T + 120}O 1.4667, ${T + 155}L 1.4667, ${T + 295}G -.2667, ${T + 420}G .1333, 830G 0` }),
  }, { tron: true }),
  ve: lich({ day: 13, to: TO, ho: D.ho }, D.ve),
};
