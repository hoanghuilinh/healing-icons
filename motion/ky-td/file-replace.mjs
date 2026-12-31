import { spec } from "./_td.mjs";
import goc, { doiCho } from "../ky/file-replace.mjs";
const DUR = 1060;
export default {
  y: "Hai tờ giấy xoay ngược lấy đà rồi tung khỏi nhau, bay thành vòng rộng theo hai mũi tên cung, mỗi tờ ngả người theo chiều bay, tờ này lượn qua trên đầu tờ kia, đổi hẳn chỗ rồi hạ xuống khớp vào nhau và nhún nhẹ",
  spec: spec(DUR, {
    ...doiCho(DUR, {
      goc: "190S -24, 225L -24, 660S 192, 820G 177.5, 960G 180", rx: 7.8, ry: 7.75, to: 1,
      nga: "190S -7, 225L -7, 430S 13, 660S -5, 820G 1.5, 960G 0",
      rut: "190S .35, 225L .35, 430O 0",
    }),
  }, { tron: true }),
  ve: goc.ve,
};
