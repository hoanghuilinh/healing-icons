import { spec } from "./_td.mjs";
import goc, { matTruoc } from "../ky/folder-2-open.mjs";
const DUR = 1000;
export default {
  y: "Mặt trước ngả đổ hẳn ra ngoài cho miệng bìa mở toang, bìa chúi theo, rồi mặt trước dựng phắt dậy đóng phập làm cả bìa bật khỏi mặt bàn ngả ra sau, rơi xuống thì mặt trước bung ra lại",
  spec: spec(DUR, {
    root: { o: "12 20.6667", r: "205O 4, 240L 4, 435F 0, 560O -11, 690F 0, 755O 1.5, 885G 0", tx: "205O -.6, 240L -.6, 435F 0, 560O -.4, 690F 0", ty: "435L 0, 560O -4.8, 690F 0", sy: "205O .97, 240L .97, 435F 1, 690L 1, 755O .9, 885G 1.02, 980G 1", sx: "690L 1, 755O 1.04, 885G .99, 980G 1" },
    ...matTruoc(DUR, { cao: "205O 14.6, 240L 14.6, 435F 7, 590L 7, 770O 12.4, 930G 11", nga: "205O -20, 240L -20, 435F 15.07, 590L 15.07, 770O -7, 930G 0", trai: "240L 0, 435F -1.335, 590L -1.335, 770O 0" }),
  }, { tron: true }),
  ve: goc.ve,
};
