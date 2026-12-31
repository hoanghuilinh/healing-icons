import { spec } from "./_td.mjs";
import { bien, veTheoBien, PHAI, DAY } from "../ky/map-alert.mjs";
import { giay } from "../ky/map-check.mjs";
const DUR = 980, T = 440;
export default {
  y: "Biển tam giác nhảy bổng lên rồi nện mạnh cả biển lẫn dấu than xuống góc bản đồ, hất cả tờ giấy dạt sang trái và rung bần bật, góc phải sụp sâu rồi bật vọt lên, sóng chạy qua các nếp gấp rồi tắt dần",
  spec: spec(DUR, {
    ...giay(DUR, { cham: T, sup: 2.4, gap: 0.2, keo: [-1.5, 0.9], nghieng: 2.5, tre: 16, phai: PHAI, day: DAY, cho: 0.6, nhip: [[105, "O", 1], [210, "S", -0.4], [325, "S", 0.15], [430, "S", 0]], rut: { phai: `60L 0, 240O 3.9, 335L 3.9, ${T}F 1, ${T + 80}O 3.2, ${T + 150}L 3.2, ${T + 290}G 1.9, ${T + 330}L 1.9, ${T + 460}G 0` } }),
    dau: bien(DUR, { nghieng: `130O -4, 290O 8, 330L 8, ${T}F 0, ${T + 110}O -11, ${T + 260}S 5, ${T + 380}S -2.5, ${T + 490}S 0`, nhac: `110O .3, 290O -3.2, 330L -3.2, ${T}F 0, ${T + 75}O 1.2, ${T + 240}S -.3, ${T + 370}S 0`, lui: `110G 0, 290O -1, 330L -1, ${T}F 0, ${T + 110}O -.3, ${T + 260}S .2, ${T + 390}G 0` }),
    than2: { o: "17.6667 22.8", up: "dau", ty: `130O .3, 290O -1.4667, 355L -1.4667, ${T + 25}F .3, 590G 0`, s: `130O 1, 290O .84, 355L .84, ${T + 25}F 1.12, 530L 1.12, 690G 1` },
  }, { tron: true }),
  ve: veTheoBien(),
};
