import { spec } from "./_td.mjs";
import goc, { k60, VONG, xich } from "../ky/repeat-2.mjs";
const DUR = 1200, V = +VONG.toFixed(3);
export default {
  y: "Đạp xe leo dốc: xích lùi lấy đà, mỗi mắt ăn răng ở góc là cả khung chồm tới trước một nấc rồi khựng, mắt cuối giật mạnh làm khung bốc đầu vọt ra xa, rơi xuống rồi lăn trôi về chỗ",
  spec: spec(DUR, xich(DUR, {
    s: k60(`8S -2.6, 14S 12.7, 16S 11.7, 18L 11.7, 25S 25.6, 27S 24.6, 29L 24.6, 36S 41, 38S 40, 40L 40, 48S ${V + 1.2}, 51L ${V + 1.2}, 62S ${V}`),
    root: {
      o: "5.6667 20", tx: k60("8S -2.2, 10L -2.2, 14F .2, 18L .2, 20L .2, 25F 1, 31L 1, 36F 1, 42L 1, 49O 4.6, 53L 4.6, 66S -.7, 71S 0"), ty: k60("8S .6, 14S 0, 42L 0, 48O -1.4, 52L -1.4, 57F .5, 64S 0"),
      r: k60("8S 4, 13S -3, 18S 0, 20L 0, 25S -4, 29S 0, 31L 0, 36S -4, 40S 0, 42L 0, 48O -17, 51L -17, 57F 2.5, 64S 0"),
    },
  }), { tron: true }),
  ve: goc.ve,
};
