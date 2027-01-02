import { spec } from "./_td.mjs";
import goc from "../ky/circle-warning.mjs";
const di = { tx: "282L 0, 360O -4.6, 530S 1.2, 540L 1.2, 625O 4.5, 800G -.3, 920G 0", ty: "540L 0, 625O -2.8, 655L -2.8, 765F .5, 860G 0" };
export default {
  y: "Chuông điểm hai tiếng: chấm của dấu than quất vào vách trái làm cả vòng văng sang trái, quất vách phải thì vòng bị hất nảy lên sang phải, rơi xuống bẹp nhẹ, dấu lắc tắt dần",
  spec: spec(1000, {
    vong: { o: "12 21.6667", ...di, sx: "282L 1, 315O 1.04, 400G 1, 540L 1, 580O 1.04, 660G 1, 765L 1, 800O 1.06, 890G 1", sy: "282L 1, 315O .96, 400G 1, 540L 1, 580O .96, 660G 1, 765L 1, 800O .9, 890G 1" },
    than: { o: "12 7.2413", ...di, r: "100O -15, 272F 43, 330O 36, 530S -43, 600O -36, 740G 20, 860G -7, 960G 0" },
    cham: { o: "12 7.2413", ...di, r: "115O -17, 287F 47, 345O 36, 545S -47, 615O -36, 755G 23, 875G -8, 980G 0" },
  }),
  ve: goc.ve,
};
