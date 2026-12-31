import { spec } from "./_td.mjs";
import goc, { themTang } from "../ky/database-plus.mjs";
const DUR = 980;
export default {
  y: "Dấu cộng vặn ngược thu nhỏ lấy đà rồi bật bổng ra ngoài góc, xoay trọn nửa vòng, trụ được kích vọt cao thêm hẳn một tầng ở dưới, mặt đĩa bị hất nảy lên trên cùng, rồi cả trụ rơi sập khít về chỗ",
  spec: spec(DUR, themTang(DUR, {
    dia: "255L 0, 375O -3.4, 455S -4.9, 480L -4.9, 625F 1, 675O 1.7, 860G 0", giua: "255L 0, 375O -3.6, 490L -3.6, 615F .5, 675O .9, 860G 0", day: "255L 0, 335O .8, 490L .8, 615F 0",
  }, {
    r: "150O -30, 195L -30, 515S 188, 640G 177, 810G 180", s: "150O .8, 195L .8, 400O 1.2, 475L 1.2, 650G .95, 810G 1", tx: "150O .4, 195L .4, 400O 1.6, 475L 1.6, 670G -.1, 810G 0", ty: "150O .8, 195L .8, 400O -2.6, 475L -2.6, 640F .5, 810G 0",
  }, "90L 1, 255S 2.18, 700L 2.18, 820G 1", "205L 1, 290S .02, 610L .02, 700S 1"), { tron: true }),
  ve: goc.ve,
};
