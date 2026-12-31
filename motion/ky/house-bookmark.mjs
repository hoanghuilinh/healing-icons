import { spec } from "./_dung.mjs";
import { dai } from "./file-bookmark.mjs";
import { nhaKhuyet, hichNha } from "./house-link.mjs";
const D = dai(20, 14.3333), DUR = 900, T = 330;
export default {
  y: "Dải đánh dấu cuộn đuôi rụt lên rồi thả tuột xuống, đầu dải vươn lên căng dài hết cỡ đẩy một bên nhà nhấc khỏi mặt đất và giữ lại, dải co bật về thì nhà sập xuống lún một nhịp",
  spec: spec(DUR, {
    ...hichNha(T + 45, { do_: 6, dai: 155, giu: 60, roi: 125, tx: -0.2667, lun: 0.96, lang: 180 }),
    // Đáy và mép phải dải chạm 24: lúc động giữ lùi vào 0,12.
    ...D.bp(DUR, [[2, "L", 0, -0.1467], [155, "O", 0.1333, -2.5333], [185, "G", 0.1333, -2.5333], [T, "F", -0.1333, -0.1467], [T + 178, "S", -1.7333, -0.1467], [T + 215, "L", -1.7333, -0.1467], [T + 325, "G", 0.3333, -0.9333], [T + 430, "G", 0.1333, -0.1467], [T + 530, "G", -0.1467, -0.1467], [DUR - 1.4, "L", -0.1467, -0.1467], [DUR - 0.7, "L", 0, 0]], `2L -.1467, ${DUR - 1.4}L -.1467, ${DUR - 0.7}L 0`),
  }, { tron: true }),
  ve: nhaKhuyet({
    mep: [10.3333, 13], ho: D.ho,
    nen: "V11.3335H18.3333C15.9405 11.3335 14 13.2739 14 15.6668V21.6668", to: "V11.3333H18.3333C15.9421 11.3333 14 13.2754 14 15.6667V22.6667",
  }, D.ve),
};
