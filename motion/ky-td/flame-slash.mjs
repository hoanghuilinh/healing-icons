import { spec } from "./_td.mjs";
import goc from "../ky/flame-slash.mjs";
import { doc } from "../ky/bug-slash.mjs";
const NGA = "125G 4.5, 260S -11, 385S 4, 478S 0";
export default {
  y: "Lửa liếm vọt lên cao, uốn hẳn sang bên này rồi bên kia thì vạch bổ xuống dập cả ngọn thụp bẹp sát đáy, lõi lửa rạp ngang, rồi lửa bùng phụt lên cao hơn hẳn dáng cũ và lắng về cháy yên",
  spec: spec(1100, {
    vach: { o: "12 12", ...doc("90L 0, 305G 2.5, 400L 2.5, 492F -1.3, 540O -2.1, 760G .4, 920G 0") },
    tren: { o: "12 22.6667", k: `${NGA}, 610O 9, 665L 9, 830G -7, 1000G 0`, sy: "125G .9, 260G 1.17, 385G 1.08, 478G 1.14, 610O .8, 665L .8, 830G 1.16, 1000G 1", sx: "125G 1.04, 260G .92, 478G .95, 610O 1.12, 665L 1.12, 830G .91, 1000G 1" },
    duoi: { o: "12 22.6667", k: `${NGA}, 610O 6, 665L 6, 830G -5, 1000G 0`, sy: "125G .94, 260G 1.08, 385G 1, 478G 1.05, 610O .84, 665L .84, 830G 1.08, 1000G 1", sx: "125G 1.04, 260G .95, 478G .97, 610O 1.11, 665L 1.11, 830G .94, 1000G 1" },
    trong: { o: "12 21.6667", up: "duoi", k: "160G -8, 300S 10, 440S -8, 478S -3, 635O 16, 690L 16, 860G -10, 1040G 0", sy: "478L 1, 635O .88, 690L .88, 860G 1.12, 1040G 1" },
  }, { tron: true }),
  ve: goc.ve,
};
