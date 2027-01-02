import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
import { doc, ghi } from "../ky-td/_td.mjs";
import { nhe } from "./download-2.mjs";
// ===== Dùng chung: vách (x = 8,3333) treo ở nóc, chân vung trên sàn, khoang trái thành hình thang theo vách =====
// Vách xiên quanh nóc nên chân luôn nằm đúng sàn. Khoang trái là cả hộp bị che đi phần bên phải vách (miếng che xiên cùng vách), chỉ một mảng nên mép không chồng nhau.
// conLac(dur, { chan: mốc chân vách dời ngang (dương là sang phải), ca: mốc cả hộp }). Trả { spec, ve }. Dùng cho hình sidebar-left (hộp 19,33 x 16,67).
const CAO = 16.6667, DO = 180 / Math.PI;
const KHUNG = "M19 3.6667H5C3.5272 3.6667 2.3333 4.8606 2.3333 6.3333V17.6667C2.3333 19.1395 3.5272 20.3333 5 20.3333H19C20.4728 20.3333 21.6667 19.1395 21.6667 17.6667V6.3333C21.6667 4.8606 20.4728 3.6667 19 3.6667Z";
const VACH = "M8.3333 3.6667V20.3333";
const NEN = "M19 2.6667H5C2.9749 2.6667 1.3333 4.3083 1.3333 6.3333V17.6667C1.3333 19.6917 2.9749 21.3333 5 21.3333H19C21.0251 21.3333 22.6667 19.6917 22.6667 17.6667V6.3333C22.6667 4.3083 21.0251 2.6667 19 2.6667Z";
export const conLac = (dur, { chan, ca }) => {
  const C = doc("tx", chan, dur), up = "ca", khoi = (d, x, c) => khoet(den("vach", `M${x} -6H60V30H${x}Z`), mang("ca", d, c));
  return {
    spec: spec(dur, { ca: { o: "12 12", ...ca }, ...nhe({ vach: { o: "8.3333 3.6667", up, k: ghi((t) => Math.atan(C(t) / CAO) * DO, dur) } }) }, { tron: true }),
    ve: {
      outline: net("vach", VACH, 2) + net("ca", KHUNG), "outline-duo": mo(0.3, khoi(KHUNG, 8.3333, 2)) + net("vach", VACH) + net("ca", KHUNG),
      fill: khoi(KHUNG, 9.3333) + net("ca", KHUNG), "fill-duo": mo(0.4, mang("ca", NEN, 2)) + khoi(NEN, 9.3333),
    },
  };
};
export default {
  y: "Con lắc: vách của thanh bên treo ở nóc, chân vách lùi sang trái một chút rồi vung rộng sang phải kéo khoang trái xoè ra, đu về quá một chút rồi đứng thẳng",
  ...conLac(940, { chan: "150S -1.2, 410S 5, 440L 5, 650S -1, 800S .3, 900S 0", ca: { tx: "150L 0, 415S -.7, 440L -.7, 655S .4, 830S 0" } }),
};
