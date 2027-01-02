import { vanNap } from "../ky/badge-check.mjs";
export default {
  y: "Vặn nắp chai: cả viền răng bị bóp siết vào và vặn ngược lấy đà, rồi nắp xoay tới hai khấc, tám múi răng bung to lần lượt theo vòng kim đồng hồ tạch tạch, múi cuối khớp thì nắp bật nẩy lên khỏi cổ chai, dấu tích quất to ra, rồi cả nắp đậy về chỗ",
  ...vanNap(1020, {
    no: "155S -1.5, 185L -1.5, 255O 2.4, 520L 2.4, 720G -.3, 860G 0", cach: 22, quay: "155S -24, 190L -24, 480G 96, 640G 88, 780G 90",
    tich: { d: "155S .25, 370L .25, 520O 0", r: "155S -7, 370L -7, 520O 4, 720G 0", s: "155S .9, 370L .9, 525O 1.24, 740G .97, 880G 1" }, root: { o: "12 12", ty: "380L 0, 525O -1.7, 700F .4, 820G 0" },
  }, 0.9),
};
