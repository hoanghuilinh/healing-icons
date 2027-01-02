import goc, { viet } from "../ky/checkbox-checked.mjs";
export default {
  y: "Viết mạnh tay: nhát ngắn ấn lún góc trái, nhát dài quất lên hất cả ô dựng đứng trên góc dưới phải, ô chông chênh một nhịp rồi đổ phịch xuống, nảy nhẹ một cái",
  spec: viet(1000, {
    hop: {
      o: "20.3333 20.3333",
      r: "7S 2, 11L 2, 17O -7, 20L -7, 31O 27, 35S 29, 38S 27, 47F 0, 51O 3.5, 57S 0",
      tx: "11L 0, 17O -.8, 20L -.8, 31O -1, 38L -1, 47S 0", ty: "11L 0, 17O -.4, 20L -.4, 31O -.6, 38L -.6, 47F 0",
    },
    tich: { d: "8S .86, 11L .86, 15F .674, 20L .674, 26F 0", s: "20L 1, 28O 1.1, 38L 1.1, 47S .96, 56S 1" },
  }),
  ve: goc.ve,
};
