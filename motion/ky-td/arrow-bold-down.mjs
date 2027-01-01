import { spec } from "./_td.mjs";
import goc, { HINH } from "../ky/arrow-bold-down.mjs";
import { nuaVong } from "../ky/arrow-bold-left.mjs";
import { tenDam } from "../ky/arrow-bold-right-from-line.mjs";
const DUR = 1020;
export default {
  y: "Mũi tên nặng trịch nhấc bổng lên khỏi khung, rơi sầm xuống cắm bằng mũi, mũi bẹp bè, thân dồn ập xuống rồi dựng lên, đứng chênh vênh trên đầu mũi, ngả nghiêng suýt đổ bên này bên kia rồi nhích về chỗ",
  spec: spec(DUR, {
    root: { o: "12 22.6", ty: "190S -3.2, 225L -3.3, 345F 2.9, 560L 2.9, 850S -.3, 960S 0", r: "190S -4, 225L -4, 330S 0, 385L 0, 540S 21, 705S -13, 840S 5, 950S 0" },
    ...nuaVong(tenDam(DUR, HINH, {
      mui: "190S -2, 225L -2, 330F .6, 540L .6, 850S 0", duoi: "190S 0, 225L 0, 375F 4.2, 410L 4.2, 550S -.6, 690S .4, 840S 0",
      bep: "334L 0, 385O 1.9, 415L 1.9, 540S -.2, 680S 0", xoe: "334L 0, 385O 1.5, 415L 1.5, 540S -.3, 690S 0", cup: "225L 0, 325S 1.5, 385O -1, 415L -1, 540S .5, 690S 0",
    })),
  }, { tron: true }),
  ve: goc.ve,
};
