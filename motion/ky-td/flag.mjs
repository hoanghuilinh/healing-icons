import { spec } from "./_td.mjs";
import { co, giu, O, S } from "../ky/flag.mjs";
const DUR = 1000, CO = co(3), PHAT = "150S 11, 175L 11, 380G -14, 500S -5, 625S -14, 780S 4, 910S 0";
// Gió giật: hai đợt sóng dài bằng hai bước vải nối nhau chạy từ cột ra mép ngoài.
const MOC = [[0, 0], [150, -2, O], [720, 28.6, S], [860, 28, S], [DUR, 28, S]];
export default {
  y: "Vải chùng xuống, cột ngả ngược gió lấy đà, rồi gió giật mạnh thổi cả cột ngả rạp sang phải, vải căng dài vượt mép, mép ngoài hất lên hai lần theo hai đợt sóng, hết gió cột bật dậy quá một chút rồi đứng yên",
  spec: spec(DUR, {
    root: { o: "5 21.3333", r: "150S -4.5, 175L -4.5, 390G 15, 620S 13, 790S -4, 920S 0" },
    vai: { o: "5 8.6667", tx: giu(DUR), ty: "150O .6, 420G .6, 760G 0", r: PHAT, k: PHAT, sx: "150S .9, 175L .9, 390G 1.15, 620S 1.12, 790S .97, 920S 1" },
    ...CO.bo(DUR, MOC, 60),
  }, { tron: true }),
  ve: CO.ve,
};
