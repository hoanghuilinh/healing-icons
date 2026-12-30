import { spec } from "./_dung.mjs";
import { dai } from "./file-bookmark.mjs";
import { nhaKhuyet, hichNha } from "./house-link.mjs";
const D = dai(15, 10.75), DUR = 900, T = 330;
export default {
  y: "Dải đánh dấu cuộn đuôi rụt lên rồi thả tuột xuống, đầu dải vươn lên căng dài hết cỡ đẩy một bên nhà nhấc khỏi mặt đất và giữ lại, dải co bật về thì nhà sập xuống lún một nhịp",
  spec: spec(DUR, {
    ...hichNha(T + 45, { do_: 6, dai: 155, giu: 60, roi: 125, tx: -0.2, lun: 0.96, lang: 180 }),
    // Đáy và mép phải dải chạm 18: lúc động giữ lùi vào 0,12.
    ...D.bp(DUR, [[2, "L", 0, -0.11], [155, "O", 0.1, -1.9], [185, "G", 0.1, -1.9], [T, "F", -0.1, -0.11], [T + 178, "S", -1.3, -0.11], [T + 215, "L", -1.3, -0.11], [T + 325, "G", 0.25, -0.7], [T + 430, "G", 0.1, -0.11], [T + 530, "G", -0.11, -0.11], [DUR - 1.4, "L", -0.11, -0.11], [DUR - 0.7, "L", 0, 0]], `2L -.11, ${DUR - 1.4}L -.11, ${DUR - 0.7}L 0`),
  }, { tron: true }),
  ve: nhaKhuyet({
    mep: [7.75, 9.75], ho: D.ho,
    nen: "V8.5001H13.75C11.9554 8.5001 10.5 9.95546 10.5 11.7501V16.2501", to: "V8.5H13.75C11.9566 8.5 10.5 9.95657 10.5 11.75V17",
  }, D.ve),
};
