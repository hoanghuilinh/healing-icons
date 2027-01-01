import { spec } from "./_td.mjs";
import goc, { tenLen } from "../ky/orientation-landscape.mjs";
const DUR = 1100, DAY = "15.6667 20.3333", TAM = "15.6667 12";
export default {
  y: "Người đang nằm ngủ thì mũi tên hất cả máy tung lên trời, người bên trong lộn nhào trọn một vòng giữa không trung, máy rơi đập xuống đất bẹp đi một chút, người ngã phịch nằm lại đúng chỗ",
  spec: spec(DUR, {
    ...tenLen(DUR, "166.667S 2.8, 200L 2.8, 316.667F -6.4, 383.333O -7.4, 666.667S 0", "166.667S 3, 216.667L 3, 366.667O -5.6, 416.667L -5.6, 700S 0"),
    may: { o: DAY, ty: "170S 1.6, 225L 1.6, 400O -5.8, 455L -5.8, 645F .8, 700O 1.6, 860S 0", r: "170S -2, 225L -2, 400O 8, 455L 8, 645F 0", sy: "645L 1, 700O .9, 850S 1.03, 990G 1", sx: "645L 1, 700O 1.06, 850S 1" },
    minh: { o: TAM, up: "may", r: "235L 0, 300S -45, 560L -335, 655F -363, 760G -360", s2: "235L 1, 320S .86, 560L .86, 660S 1", sx: "645L 1, 700O .85, 850S 1" },
    dau: { o: TAM, up: "may", r: "235L 0, 300S -45, 560L -337, 655F -366, 780G -360", s2: "235L 1, 320S .92, 560L .92, 660S 1" },
  }, { tron: true }),
  ve: goc.ve,
};
