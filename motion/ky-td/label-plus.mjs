import { spec } from "./_td.mjs";
import goc, { treoCan } from "../ky/label-plus.mjs";
const DUR = 980, T = 285;
export default {
  y: "Dấu cộng bay lên cao vặn ngược, rồi rơi xuống xoay một phần tư vòng bám phập vào góc tấm nhãn như treo thêm quả cân, góc nhãn trĩu hẳn xuống, nhãn và dấu cùng văng một nhịp rộng quanh lỗ xỏ dây, đu về quá đà rồi đứng yên",
  spec: spec(DUR, treoCan(DUR,
    { r: `150O -5, ${T - 20}L -5, ${T + 195}O 31, ${T + 220}L 31, ${T + 390}G -11, ${T + 540}G 3.5, ${T + 650}G 0` },
    { r: `160S -24, 175L -24, ${T + 90}S 88, ${T + 195}G 75, ${T + 220}L 75, ${T + 390}G 95, ${T + 540}G 88.5, ${T + 650}G 90`, s: `150O .84, 175L .84, ${T}F 1.05, ${T + 60}O 1.18, ${T + 230}G 1`, ty: `160S -5.4, 175L -5.4, ${T}F 0`, tx: `160S 3.6, 175L 3.6, ${T}F 0` },
  ), { tron: true }),
  ve: goc.ve,
};
