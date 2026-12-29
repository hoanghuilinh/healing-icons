import { spec } from "./_dung.mjs";
import { dai } from "./file-bookmark.mjs";
import { lich, treo } from "./calendar-alert.mjs";
const TO = "m10.5,11.75c0-1.792,1.458-3.25,3.25-3.25h2.5c.0856,0,.166.0188.25.0254v-3.0254H1.5v8.25c0,1.5186,1.2307,2.75,2.75,2.75h6.25v-4.75Z";
const D = dai(15, 10.75), DUR = 880, T = 330;
export default {
  y: "Dải đánh dấu cuộn rụt lên rồi thả tuột xuống dài hết cỡ, sức nặng của nó giật tờ lịch tụt xuống khỏi hai khoen treo, rồi dải co lên và tờ lịch bật về",
  spec: spec(DUR, {
    // [lúc, đường cong, đầu dải, đuôi]. Đáy và mép phải dải chạm 18: lúc động giữ lùi vào 0,12.
    ...D.bp(DUR, [[2, "L", 0, -0.12], [155, "O", -1.25, -2.3], [190, "L", -1.25, -2.3], [T, "F", -1.25, -0.12], [T + 115, "O", -0.05, -0.12], [T + 150, "L", -0.05, -0.12], [T + 290, "G", -0.55, -0.75], [730, "G", -0.12, -0.12], [878.6, "L", -0.12, -0.12], [879.3, "L", 0, 0]], "2L -.12, 878.6L -.12, 879.3L 0"),
    ...treo(DUR, { xuong: `${T + 5}L 0, ${T + 120}O 1.1, ${T + 155}L 1.1, ${T + 295}G -.4, ${T + 420}G .1, 830G 0` }),
  }, { tron: true }),
  ve: lich({ day: 9.75, to: TO, ho: D.ho }, D.ve),
};
