import { datO, roi } from "./position-bottom.mjs";
export const H = { hop: [3.6667, 3.6667, 20.3333, 8.3333], cham: ["c02", "c42", "c03", "c43", "c04", "c14", "c24", "c34", "c44"] };
export default {
  y: "Bám trần tuột tay: đầu phải của tấm tuột khỏi trần rơi phịch xuống, gạt cột chấm bên phải, cả tấm treo lủng lẳng ở đầu trái đu một nhịp, rồi vung mình hất đầu phải vọt lên áp bẹp vào trần, phồng lại và nằm ngang",
  ...datO(960, H, {
    o: { o: "5 5", r: `100S -1.5, 120L -1.5, ${roi(120, -1.5, 285, 30)}, 375S 21, 460S 27, ${roi(460, 27, 590, -2.5)}, 640L -2.5, 760S .8, 870S 0`, ty: "120L 0, 285S 1, 460S 1, 590S -1.3, 650L -1.3, 780S .3, 880S 0" },
    dang: { b: "575L 0, 618O 1.6, 650L 1.6, 780S -.4, 880S 0", l: "575L 0, 618O -.8, 650L -.8, 780S 0", r: "575L 0, 618O -.8, 650L -.8, 780S 0" },
  }),
};
