import { vanNap } from "../ky/badge-check.mjs";
export default {
  y: "Vặn nắp chai: cả viền răng bị bóp siết vào và vặn ngược lấy đà, rồi nắp xoay tới hai khấc, múi răng bung to hai đợt xen kẽ tạch tạch, đợt sau khớp thì nắp bật nẩy lên khỏi cổ chai, dấu tích quất to ra, rồi cả nắp đậy về chỗ",
  ...vanNap(1020, {
    no: "155S -1.4, 185L -1.4, 315O 1.4, 520L 1.4, 730G -.2, 870G 0", nho: 0.4, cach: 20, quay: "155S -24, 190L -24, 480G 96, 640G 88, 780G 90",
    tich: { d: "155S .12, 370L .12, 520O 0", r: "155S -7, 370L -7, 520O 4, 720G 0", s: "155S .9, 370L .9, 525O 1.24, 740G .97, 880G 1" }, root: { o: "12 12", ty: "380L 0, 525O -2.5, 700F .4, 820G 0" },
  }, 0.3),
};
