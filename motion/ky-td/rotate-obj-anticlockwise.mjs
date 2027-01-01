import { spec } from "./_td.mjs";
import goc from "../ky/rotate-obj-anticlockwise.mjs";
const DUR = 1150;
export default {
  y: "Dò mật mã két sắt: mũi tên vòng giật ngược kim ba khấc, khấc nào ô vuông cũng khựng cứng, quá số nên vặn ngược lại một khấc, trúng số thì két bung chốt, ô vuông bật văng ra rồi sập về khoá lại",
  spec: spec(DUR, {
    ten: { o: "15.6667 9.6667", r: "116.667S 14, 133.333L 14, 216.667G -24, 283.333S 12, 366.667G -24, 433.333S 12, 516.667G -26, 566.667L -26, 666.667S 16, 800S 6, 933.333S -5, 1050S 0", tx: "666.667L 0, 783.333O -1.6, 816.667L -1.6, 933.333S 0", ty: "666.667L 0, 783.333O 1.8, 816.667L 1.8, 933.333S 0" },
    o: {
      o: "10 15.3333", deu: 90, r: "116.667S 2, 133.333L 2, 216.667S -47, 266.667S -45, 283.333L -45, 366.667S -93, 416.667S -90, 433.333L -90, 516.667S -139, 550S -135, 583.333L -135, 683.333S -90",
      tx: "666.667L 0, 766.667O -3.3, 800L -3.3, 900F 0", ty: "666.667L 0, 766.667O 3.8, 800L 3.8, 900F -.4, 1016.667S 0", s: "666.667L 1, 766.667O 1.14, 800L 1.14, 900F .92, 1016.667S 1",
      r2: "666.667L 0, 766.667S 14, 800L 14, 900F 0",
    },
  }),
  ve: goc.ve,
};
