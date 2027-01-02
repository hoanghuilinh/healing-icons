import { spec, net } from "./_dung.mjs";
import { veVach } from "./menu.mjs";
// ===== Ba lá sách của cửa chớp: mỗi lá xoay quanh giữa nó, lá trên đi trước =====
const Y = [6.3333, 12, 17.6667];
/** la: mốc ba lá từ trên xuống. */
export const laSach = (dur, la) => ({ spec: spec(dur, Object.fromEntries(la.map((m, i) => [`l${"abc"[i]}`, { o: `12 ${Y[i]}`, ...m }]))), ve: veVach(Y.map((y, i) => (c) => net(`l${"abc"[i]}`, `M3 ${y}H21`, c)), [1], [0, 2]) });
export default {
  y: "Cửa chớp đón gió: ba lá sách ép sát lại, rồi gió thốc làm từng lá từ trên xuống lật nghiêng cùng một hướng và dạt ra, khe giữa các lá mở rộng, giữ một nhịp, rồi lần lượt sập lại nằm ngang, lá dưới cùng đóng cạch sau chót",
  ...laSach(860, [
    { r: "110S 5, 290S -21, 430L -19, 535F 3, 660S 0", ty: "110S .7, 300S -1.3, 430L -1.3, 535F .35, 660S 0" },
    { r: "30L 0, 140S 5, 325S -21, 475L -19, 580F 3, 705S 0" },
    { r: "60L 0, 170S 5, 360S -21, 520L -19, 625F 3, 760S 0", ty: "110S -.7, 170L -.7, 360S 1.3, 520L 1.3, 625F -.35, 760S 0" },
  ]),
};
