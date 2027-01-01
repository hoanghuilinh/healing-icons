import { spec } from "./_td.mjs";
import goc, { BON, CAP, TAM, chumTen, vongNo, treSau } from "../ky/arrows-all-directions.mjs";
import { yenNghi } from "../ky/arrow-trend-down.mjs";
const DUR = 1150;
export default {
  y: "Vòng giữa co rút nén hơi rồi nổ tung, bốn mũi tên bị hất văng ra ngoài khung lần lượt chéo qua chéo lại, hơi tắt thì cả bốn bị hút ngược về ép vòng bẹp nhỏ lại, vòng phồng lên đẩy bốn mũi ra lần nữa rồi yên",
  spec: spec(DUR, {
    yen: yenNghi(DUR), ...vongNo(DUR, TAM, CAP, "170S -1.25, 190L -1.25, 247F .8, 280O 1, 440L 1, 660S -1.15, 690L -1.15, 850S .25, 1000S 0"),
    ...chumTen(DUR, BON.map((m, i) => ({ ...m, moc: {
      mui: treSau("170S -1.8, 222L -1.8, 300F 6.4, 360O 7.5, 430L 7.5, 660S -1.5, 690L -1.5, 820S 1.1, 1000S 0", 200, i * 30), duoi: treSau("170S .25, 238L .25, 325F 2.6, 380O 3.8, 430L 3.8, 650S -1, 690L -1, 820S 1, 1000S 0", 200, i * 30), cup: treSau("170S -7, 222L -7, 290F 9, 430O -3, 560S 8, 680O -7, 840S 0", 200, i * 30),
    } }))),
  }, { tron: true }),
  ve: goc.ve,
};
