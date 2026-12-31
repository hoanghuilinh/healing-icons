import { spec } from "./_td.mjs";
import goc, { vongTen } from "../ky/archive-sync.mjs";
export default {
  y: "Mũi tên vòng vặn ngược lấy đà rồi quay trọn một vòng, đầu tên quét xuống đập bẹp khay và hất khay văng sang trái, mũi tên bật nẩy lên cao; khay ngả nghiêng trượt về, mũi tên rơi khớp lại chỗ",
  spec: spec(1100, {
    ...vongTen("160O -34, 195L -34, 715S 370, 845G 358, 950G 360", "160O -.32, 310L -.32, 490S 0", { s: "160O .92, 440G 1.06, 660L 1.06, 860G 1", tx: "160O -.3, 440G .3, 620G 1.1, 850G 0", ty: "160O .3, 320L .3, 430S 1.1, 640O -2.3, 850F .3, 960G 0" }),
    khay: { o: "4 21.3333", ty: "320L 0, 415S 1.4, 475L 1.4, 620O 0", sy: "160O 1.04, 310S 1, 410S .8, 475L .8, 620O 1.08, 850L 1, 900O .93, 1010G 1", sx: "320L 1, 425S 1.05, 475L 1.05, 620O .98, 780G 1", tx: "355L 0, 500S -2.2, 545L -2.2, 790G .2, 930G 0", r: "355L 0, 540S -7, 580L -7, 760G .8, 900G 0" },
    mieng: { o: "12 15", up: "khay", ty: "320L 0, 440S 1.1, 485L 1.1, 625O -1.2, 850G 0, 910O .6, 1030G 0" },
  }, { tron: true }),
  ve: goc.ve,
};
