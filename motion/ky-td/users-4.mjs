import goc, { KEO } from "../ky/users-4.mjs";
import { haiNguoiChe } from "../ky/users-3.mjs";
export default {
  y: "Người bên trái ngả hẳn ra ngoài lấy đà rồi huých mạnh sang trêu bạn, hai mái đầu cụng sát nhau, người bên phải bị hất bay lên ngả văng ra ngoài, rơi xuống loạng choạng rồi cả hai đứng thẳng lại",
  spec: haiNguoiChe(940,
    ["7 20", { r: "180O -15, 220L -15, 380F 10.8, 440L 10.8, 640G -4, 830G 0", tx: "180O -.6, 220L -.6, 380F -.75, 440L -.75, 640G 0, 830G 0", sy: "180O .9, 220L .9, 380F 1.03, 440L 1.03, 640G .98, 830G 1" },
      "7 9.3333", { tx: "180O -.6, 220L -.6, 380F 0, 640G -.4, 830G 0", ty: "180O .2, 220L .2, 380F 0" }],
    ["17 20", { r: "415L 0, 560O 19, 610L 19, 775G -5, 900G 0", tx: "415L 0, 560O 0, 610L 0, 775G 0", ty: "415L 0, 530O -3.4, 665F 0", sy: "415L 1, 500O 1.08, 665F .98, 725O .87, 860G 1", sx: "415L 1, 500O .96, 665F 1, 725O 1.05, 860G 1" },
      "17 9.3333", { tx: "415L 0, 565O 1, 620L 1, 785G -.5, 900G 0", ty: "415L 0, 540O -.6, 665F 0, 740O .15, 860G 0", sy: "415L 1, 500O .94, 665F 1, 725O 1.1, 860G 1", sx: "415L 1, 500O 1.04, 665F 1" }], KEO),
  ve: goc.ve,
};
