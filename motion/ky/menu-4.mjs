import { spec, net } from "./_dung.mjs";
import { veVach } from "./menu.mjs";
// ===== Ba lá sách của cửa chớp: mỗi lá xoay quanh giữa nó, lá trên đi trước =====
const Y = [6.3333, 12, 17.6667];
/** la: mốc ba lá từ trên xuống. */
export const laSach = (dur, la) => ({ spec: spec(dur, Object.fromEntries(la.map((m, i) => [`l${"abc"[i]}`, { o: `12 ${Y[i]}`, ...m }]))), ve: veVach(Y.map((y, i) => (c) => net(`l${"abc"[i]}`, `M3 ${y}H21`, c)), [1], [0, 2]) });
export default {
  y: "Cửa chớp đón gió: ba lá sách ép sát lại, rồi gió thốc làm từng lá từ trên xuống lật nghiêng cùng một hướng và dạt ra, khe giữa các lá mở rộng, giữ một nhịp, rồi lần lượt sập lại nằm ngang, lá dưới cùng đóng cạch sau chót",
  ...laSach(880, [
    { r: "110S 5, 290S -21, 430L -19, 560S 5, 700S 0", ty: "110S 1.1, 300S -1.2, 430L -1.2, 560S .6, 700S 0" },
    { r: "30L 0, 140S 5, 325S -21, 475L -19, 605S 5, 745S 0" },
    { r: "60L 0, 170S 5, 360S -21, 520L -19, 650S 5, 790S 0", ty: "110S -1.1, 170L -1.1, 360S 1.2, 520L 1.2, 650S -.6, 790S 0" },
  ]),
};
