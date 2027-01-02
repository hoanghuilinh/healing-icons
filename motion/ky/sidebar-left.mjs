import { spec, net, mang, mo } from "./_dung.mjs";
import { doc, ghi } from "../ky-td/_td.mjs";
import { nhe } from "./download-2.mjs";
// ===== Dùng chung: vách (x = 8,3333) treo ở nóc, chân vung trên sàn, khoang trái thành hình thang theo vách =====
// Mọi phần xiên quanh nóc nên chân vách luôn nằm đúng sàn. Xiên đủ 5 thì khối hở ra phía sau, nên có hai lớp xiên ít hơn (`lot`, `lot2`) lấp vào; khi chân lùi trái hai lớp này xiên 0,7 để vừa không lố vách vừa không lòi qua góc bo.
// conLac(dur, { chan: mốc chân vách dời ngang (dương là sang phải), ca: mốc cả hộp }). Trả { spec, ve }. Dùng cho hình sidebar-left (hộp 19,33 x 16,67).
const CAO = 16.6667, DO = 180 / Math.PI;
const KHUNG = "M19 3.6667H5C3.5272 3.6667 2.3333 4.8606 2.3333 6.3333V17.6667C2.3333 19.1395 3.5272 20.3333 5 20.3333H19C20.4728 20.3333 21.6667 19.1395 21.6667 17.6667V6.3333C21.6667 4.8606 20.4728 3.6667 19 3.6667Z";
const VACH = "M8.3333 3.6667V20.3333", TRONG = "M5 3.6667H7.9V20.3333H5C3.5283 20.3333 2.3333 19.1384 2.3333 17.6667V6.3333C2.3333 4.8616 3.5283 3.6667 5 3.6667Z";
const NEN = "M19 2.6667H5C2.9749 2.6667 1.3333 4.3083 1.3333 6.3333V17.6667C1.3333 19.6917 2.9749 21.3333 5 21.3333H19C21.0251 21.3333 22.6667 19.6917 22.6667 17.6667V6.3333C22.6667 4.3083 21.0251 2.6667 19 2.6667Z";
const TRAI = "M7.9 2.6667H5C2.9779 2.6667 1.3333 4.3112 1.3333 6.3333V17.6667C1.3333 19.6888 2.9779 21.3333 5 21.3333H7.9Z";
const o = (a, b, no = 0) => `M${a} ${3.6667 - no}H${b}V${20.3333 + no}H${a}Z`;
export const conLac = (dur, { chan, ca }) => {
  const C = doc("tx", chan, dur), xien = (m) => ghi((t) => Math.atan((C(t) * (C(t) < 0 ? Math.max(m, 0.7) : m)) / CAO) * DO, dur), up = "ca", khoi = (c, no, x) => mang("ca", no ? TRAI : TRONG, c) + mang("lot", o(5.5, 8.9, no), c) + mang("lot2", o(6, 8.9, no), c) + mang("vach", o(6.35, x, no), c);
  return {
    spec: spec(dur, { ca: { o: "12 12", ...ca }, ...nhe({ vach: { o: "8.3333 3.6667", up, k: xien(1) }, lot: { o: "8.3333 3.6667", up, k: xien(0.33) }, lot2: { o: "8.3333 3.6667", up, k: xien(0.72) } }) }, { tron: true }),
    ve: {
      outline: net("vach", VACH, 2) + net("ca", KHUNG), "outline-duo": mo(0.3, khoi(2, 0, 8.3333)) + net("vach", VACH) + net("ca", KHUNG),
      fill: khoi(1, 0, 9.3333) + net("ca", KHUNG), "fill-duo": mo(0.4, mang("ca", NEN, 2)) + khoi(1, 1, 9.3333),
    },
  };
};
export default {
  y: "Con lắc: vách của thanh bên treo ở nóc, chân vách lùi sang trái một chút rồi vung rộng sang phải kéo khoang trái xoè ra, đu về quá một chút rồi đứng thẳng",
  ...conLac(940, { chan: "150S -1.2, 410S 5, 440L 5, 650S -1, 800S .3, 900S 0", ca: { tx: "150L 0, 415S -.7, 440L -.7, 655S .4, 830S 0" } }),
};
