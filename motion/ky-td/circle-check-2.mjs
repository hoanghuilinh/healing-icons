import { go, VE } from "../ky/circle-check-2.mjs";
export default {
  y: "Phá cửa: dấu tích gõ một cái cửa chỉ hé, lùi sâu lấy đà làm cả vòng trễ xuống, rồi phóng vọt cả người ra ngoài qua miệng vòng toác rộng, nhát ngắn móc theo lôi vòng bay lên, hết đà thì cả hai rơi về chỗ",
  spec: go(1000, {
    tich: {
      d: "9S .44, 11L .44, 14F .28, 17L .28, 21S .5, 23L .5, 29F 0", r: "9S -7, 12L -7, 14F -1, 17L -1, 21S -10, 22L -10, 28F 0, 60L 0",
      tx: "17L 0, 22S -.6, 24L -.6, 32O 4.5, 35L 4.5, 48S -.3, 57S 0", ty: "17L 0, 22S .8, 24L .8, 32O -5.75, 35L -5.75, 48S .4, 57S 0",
    },
    he: "3L 0, 11S -29.35, 13L -29.35, 15O -11, 18L -11, 21S -29.35, 23L -29.35, 28O 34, 35L 34, 46S -7, 54S 2, 59S 0",
    dat: "13L 0, 15O 1, 18L 1, 22S -1.6, 24L -1.6, 34O 3.7, 37L 3.7, 49S -.6, 58S 0",
    loe: ["13L 0, 15O 9, 18L 9, 20S 2", "28L 0, 31O 14, 36L 14, 45S 0"],
  }),
  ve: VE,
};
