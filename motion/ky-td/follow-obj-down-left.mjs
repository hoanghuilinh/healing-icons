import goc, { vo } from "../ky/follow-obj-down-left.mjs";
const DUR = 1080;
export default {
  y: "Mũi tên như mèo rình lùi xa rồi vồ thật sâu xuống tận chỗ ô vuông nằm, ô vuông thót lên cao lộn nhào một phần tư vòng né kịp, mũi tên vồ trượt, hụt hẫng lùi về, ô vuông lộn nốt rơi xuống liền bị vồ trúng góc, văng lùi ra rồi trượt về",
  spec: vo(DUR, {
    mui: "185S -4.3, 245L -4.3, 375F 6.2, 405O 6.6, 465L 6.6, 640G -2.2, 660L -2.2, 745F 3.7, 775L 3.7, 950G 0", duoi: "185S -3, 250L -3, 390F 5.8, 415O 6.4, 465L 6.4, 640G -1.9, 670L -1.9, 760F 3.4, 785L 3.4, 960G 0", cup: "185S -8, 245L -8, 370F 15, 465L 15, 640G 0",
  }, {
    sx: "190S 1.08, 240L 1.08, 312S .95, 390S 1, 660L 1, 695O 1.08, 770G 1", sy: "190S .87, 240L .87, 312S 1.06, 390S 1, 660L 1, 695O .9, 770G 1",
    tx: "240L 0, 392O -3, 470L -3, 660F 0", ty: "190S .5, 240L .5, 392O -14.2, 470L -14.2, 660F 0, 690O .5, 770G 0", r: "240L 0, 412S -96, 480S -90, 658S -180",
    tx2: "741L 0, 820O -3.1, 980G 0", ty2: "741L 0, 820O 3.1, 980G 0",
  }),
  ve: goc.ve,
};
