import { spec } from "./_td.mjs";
import goc, { BON, CAP, TAM, chumTen, vongNo, treSau } from "../ky/arrows-all-directions.mjs";
import { yenNghi } from "../ky/arrow-trend-down.mjs";
const DUR = 1150;
export default {
  y: "Vòng giữa co rút nén hơi rồi nổ tung, bốn mũi tên bị hất văng ra ngoài khung lần lượt chéo qua chéo lại, hơi tắt thì cả bốn bị hút ngược về ép vòng bẹp nhỏ lại, vòng phồng lên đẩy bốn mũi ra lần nữa rồi yên",
  spec: spec(DUR, {
    yen: yenNghi(DUR), ...vongNo(DUR, TAM, CAP, "180S -1.25, 200L -1.25, 255F .12, 350L .12, 440O 1.5, 460L 1.5, 660S -1.15, 690L -1.15, 850S .25, 1000S 0"),
    ...chumTen(DUR, BON.map((m, i) => ({ ...m, moc: {
      mui: treSau("180S -1.9, 215L -1.9, 300F 6.4, 360O 7.5, 430L 7.5, 660S -1.5, 690L -1.5, 820S 1.1, 1000S 0", 200, i * 22), duoi: treSau("180S -.5, 240L -.5, 325F 2.6, 380O 3.8, 430L 3.8, 650S -1, 690L -1, 820S 1, 1000S 0", 200, i * 22), cup: treSau("180S -7, 215L -7, 290F 9, 430O -3, 560S 8, 680O -7, 840S 0", 200, i * 22),
    } }))),
  }, { tron: true }),
  ve: goc.ve,
};
