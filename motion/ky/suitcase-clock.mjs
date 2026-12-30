import { spec, mang, khoet } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { vali } from "./suitcase-refresh.mjs";
import { giua, chuan } from "./suitcase-alert.mjs";
import { DIA, TRON } from "./suitcase-check.mjs";
const DUR = 1040, T = 570;
// Hai kim khớp nhau, kim giờ đi chậm suốt lượt quét, như bag-clock. Dấu chạm mép 18: giữ lùi vào 0,12.
const DAU = { o: "14 13", s: `110O .9, 310G .96, ${T}L .96, ${T + 85}O .92, ${T + 185}L .92, ${T + 320}G 1`, tx: "2L -.12, 110O -.12, 310G -.3, 570L -.3, 720G -.12, 940L -.12, 1038.6G -.1, 1039.3L 0", ty: `110O .2, 310G 0, ${T}L 0, ${T + 90}O .75, ${T + 185}L .75, ${T + 305}G -.1, ${T + 400}G 0` };
// Kim quét thì vali ngồi thụp dần xuống chờ; đến giờ thì chồm lên góc đáy phải, đáy trái nhấc khỏi nền, rồi rơi phịch xuống.
const THAN_VALI = { o: "12 16", r: `110L 0, ${T - 20}S -1.7, ${T + 30}L -1.7, ${T + 165}O 5, ${T + 190}L 5, ${T + 305}F -.5, ${T + 405}G 0` };
export default {
  y: "Kim đồng hồ vặn ngược lấy đà rồi quét trọn một vòng, vali thụp dần xuống chờ, đúng lúc điểm giờ thì mặt đồng hồ giật, vali chồm lên góc phải như đòi đi rồi thả phịch đáy xuống, quai sụp vào rồi bật ra",
  spec: spec(DUR, {
    dau: DAU, ho1: giua(DUR, [14, 13], THAN_VALI, DAU, 0.5),
    phut: { o: "14 13", up: "dau", r: `105O -18, ${T + 25}S 366, 780G 360` },
    gio: { o: "14 13", up: "dau", r: `110G -35, ${T + 25}S 4, 780G 0` },
    than: THAN_VALI,
    quai: { o: "9 5", up: "than", k: `${T + 25}L 0, ${T + 120}O 7, ${T + 265}G -3, ${T + 375}G 0`, ty: `150L 0, ${T - 20}S .35, ${T + 30}L .35, ${T + 150}G 0, ${T + 298}L 0, ${T + 350}O .75, ${T + 435}G 0` },
  }, { tron: true }),
  ve: chuan(vali({ ...TRON, mep: [7.17578, 8.14101] }, (c) => khoet(netDen("gio", "M14 13L15.6191 13.665") + netDen("phut", "M14 13V11.25"), mang("dau", DIA, c), "t"))),
};