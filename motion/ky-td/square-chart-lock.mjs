import { spec } from "./_td.mjs";
import goc, { O, nhayRieng } from "../ky/square-chart-lock.mjs";
import { bieuDo } from "../ky/square-chart-heart.mjs";
const DUR = 1000, MO = 175, T = 540, S = T - MO;
export default {
  y: "Khoá nhún rồi bật lên, càng mở toang, ba cột được thả nhảy lên xuống mỗi cột một kiểu và ô biểu đồ ngả rời ra, khoá rơi sập lại thì cả ba cột khựng về đúng số cũ, ô bị giật nẩy về phía khoá rồi yên",
  spec: spec(DUR, {
    ...bieuDo(DUR, {
      ...O, cham: MO, ...nhayRieng(S, [[3.6, -3.4, -1.6], [-6, 1, -2.4], [0.5, -2.1, -1.2]]),
      nghieng: -6.5, keo: [-0.7, 0.1], nhipK: [[140, "O", 1], [S - 85, "L", 0.85], [S, "F", 0], [S + 80, "O", -0.5], [S + 240, "G", 0.12], [S + 370, "G", 0]],
      rut: { tren: `${T - 60}L 0, ${T + 80}O 1.3, ${T + 240}G 0`, phai: `90L 0, 230O .5, ${T - 10}L .5, ${T + 80}O 1.4, ${T + 240}G 0` },
    }),
    khoa: { o: "19 10.6667", tx: `130G 0, 340O .9, ${T - 120}G .9, ${T}F 0`, ty: `130O .3, 340O -1.8, ${T - 120}G -1.6, ${T}F 0`, r: `130G 0, 340O 10, ${T - 120}G 9, ${T}F 0`, sy: `130O .8, 290O 1.06, 410G 1, ${T}L 1, ${T + 70}O .8, ${T + 240}P 1`, sx: `130O 1.06, 290O .97, 410G 1, ${T}L 1, ${T + 70}O 1.07, ${T + 240}P 1` },
    cang: { o: "21 5", up: "khoa", r: `125G 0, 325P 50, ${T - 120}G 46, ${T}F 0`, ty: `125G 0, 310O -.7, ${T - 120}G -.7, ${T}F 0` },
  }, { tron: true }),
  ve: goc.ve,
};
