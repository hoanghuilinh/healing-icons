import goc, { gat } from "../ky/circle-dollar-out.mjs";
export default {
  y: "Như quay đồng xu: đồng tiền vặn người ghì mũi tên vào miệng vòng, rồi xoay tít trọn một vòng quanh trục đứng, tới lượt mặt thứ hai thì quất tên văng hẳn ra ngoài, vòng giật văng về góc đối diện, xu chao thêm một nhịp rồi yên",
  spec: gat(1120, {
    ten: {
      mui: "240S -3.6, 455L -3.8, 595S 3.4, 655L 3.4, 920S -.3, 1070G 0",
      duoi: "240S -2.1, 455L -2.3, 595S 2, 655S 3.4, 920S -.3, 1070G 0",
      xoe: "240S 2, 455L 2, 595S -7, 655S 4, 920S 0, 1070L 0",
      ty: "240S -.5, 455L -.5, 595S 0",
    },
    khe: { tx: "240S -2, 455L -2, 595S 1, 655L 1, 920S 0", ty: "240S -.4, 455L -.4, 595S 0" },
    dola: [["240S", { ngang: 0.72, r: -10, dat: [-1.1, -1.1] }], ["335F", { ngang: 0.3, r: -5, dat: [-1.1, -1.1] }], ["420O", { ngang: 1, r: 0, dat: [-1.3, -1.3] }], ["485F", { ngang: 0.3, r: 3, dat: [-1, -1.2] }], ["610O", { ngang: 1.2, r: 12, dat: [-0.6, -1] }], ["660L", { ngang: 1.2, r: 12, dat: [-0.6, -1] }], ["850S", { ngang: 0.88, r: -7 }], ["1060G", {}]],
    vong: { he: "240S 10, 460L 10, 580S 11, 650L 11, 890S -2.5, 1060G 0", he2: "460L 0, 580S 11, 650L 11, 890S -2.5, 1060G 0", dat: "150L 0, 260S .8, 455L .8, 600S 3.8, 655L 3.8, 900S -.35, 1060G 0" },
  }),
  ve: goc.ve,
};
