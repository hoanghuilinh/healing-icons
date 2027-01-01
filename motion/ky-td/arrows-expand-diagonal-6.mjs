import { spec } from "./_td.mjs";
import goc, { HAI, canhMoc } from "../ky/arrows-expand-diagonal-6.mjs";
import { moHai } from "../ky/arrows-expand-diagonal-4.mjs";
const DUR = 1150;
export default {
  y: "Mũi tên hai đầu thu về tâm thành một mầm nhỏ, rồi thân tự vẽ vọt ra ngoài khung hai phía với đôi cánh còn cụp như ô khép, tới nơi cánh bung ngược ra như ô bị gió lật, khép lại đúng dáng rồi cả hai lùi về chỗ",
  spec: spec(DUR, canhMoc(moHai(DUR, HAI, "200S -4.4, 216.67L -4.4, 333.33F 5.6, 400O 6.5, 500S 7.8, 600L 7.8, 830S -.7, 1010S 0", "200S -4.4, 250L -4.4, 366.67F 5.6, 433.33O 6.5, 533.33S 7.8, 633.33L 7.8, 850S -.7, 1020S 0",
    { rieng: [{ cup: "200S 7, 283.33L 7, 350F 21, 366.67L 21, 433.33S -14, 550S 9, 680S -4, 800S 0" }, { cup: "200S 7, 316.67L 7, 383.33F 21, 400L 21, 466.67S -14, 580S 9, 710S -4, 830S 0" }], k: 0.35 }), "200S .44, 233.33L .44, 383.33S 0", "200S .44, 266.67L .44, 416.67S 0"), { tron: true }),
  ve: goc.ve,
};
