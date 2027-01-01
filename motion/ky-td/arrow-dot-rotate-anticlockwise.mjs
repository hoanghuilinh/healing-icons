import goc, { chamQuay } from "../ky/arrow-dot-rotate-anticlockwise.mjs";
export default {
  y: "Chấm lùi bật hẳn ra ngoài góc lấy đà, lao vào húc đuôi cung bắn mũi tên quay vụt trọn vòng, cả vòng bị hích lăn sang phải, chấm nhảy vào giữa phồng lên xem mũi chạy quanh, rồi vọt ra khỏi khoảng hở và rơi về chỗ",
  spec: chamQuay(1050, -1, {
    mui: "90L 0, 200S -7, 272L -7, 310L 13, 640L 337, 680L 361, 725L 371, 860G 360", bot: "90L 0, 200S 9, 272L 9, 420S 0", s: "200S .96, 420S 1.05, 640L 1.05, 850G 1", canh: "1L 0", het: 950,
    goc: "190S 160, 205L 160, 272F 129.5, 310L 129.5, 690L 137.86", bk: "190S 11.4, 205L 11.4, 272F 9.5, 278L 9.5, 385O 0, 645L 0, 765O 11.1, 890F 9.2, 940O 9.4398", bop: "190S .92, 272F 1.06, 310S .9, 430S 1.2, 570L 1.1, 720S .96, 890L 1, 915O 1.07, 970G 1",
    root: { tx: "190S -.5, 272L -.5, 420O 2, 600L 2, 820G -.3, 960G 0", ty: "190S .3, 272L .3, 420O -1, 600L -1, 820G .2, 960G 0" },
  }),
  ve: goc.ve,
};
