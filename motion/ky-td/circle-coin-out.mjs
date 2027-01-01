import goc, { bung } from "../ky/circle-coin-out.mjs";
export default {
  y: "Mũi tên bị ấn sâu vào miệng vòng, đuôi ép đồng xu dẹt lép vào phía thành, ghì một nhịp, rồi xu bung bắn tên vọt hẳn ra ngoài, vòng giật văng về góc đối diện, xu nhún thêm một cái nhỏ rồi tên trôi về",
  spec: bung(1120, {
    ten: {
      mui: "260S -4.6, 330L -4.7, 490S 3.4, 545L 3.5, 860S -.3, 1060G 0",
      duoi: "260S -4.6, 330L -4.7, 490S 2.1, 545S 3.5, 860S -.3, 1060G 0",
      xoe: "260S 3, 330L 3, 480S -6, 560S 5, 860S 0, 1060G 0",
      ty: "260S -2.2, 330L -2.4, 490S 0, 1060L 0",
    },
    khe: { tx: "260S -3, 330L -3.2, 490S 1, 545L 1, 860S 0", ty: "260S -1.5, 330L -1.6, 490S 0, 545L 0, 860S 0" },
    xu: [["115L", {}], ["260S", { truoc: -2.4, sau: -0.6, no: 0.7 }], ["340L", { truoc: -2.6, sau: -0.6, no: 0.8 }], ["460S", { truoc: 3, sau: 0.9, no: -0.25 }], ["500L", { truoc: 3, sau: 1.5, no: -0.25 }], ["660S", { truoc: -1, sau: -0.5, no: 0.35 }], ["830S", { truoc: 0.3, sau: 0.1, no: 0 }], ["980G", {}]],
    vong: { he: "345L 0, 460S 12, 530L 12, 840S -2.5, 1040G 0", dat: "160L 0, 275S .8, 340L .9, 480S 4, 530L 4, 850S -.4, 1040G 0" },
  }),
  ve: goc.ve,
};
