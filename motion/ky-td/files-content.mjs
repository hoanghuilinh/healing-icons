import { spec } from "./_td.mjs";
import goc, { dongVang } from "../ky/files-content.mjs";
export default {
  y: "Tờ trước bật bổng mép dưới lên thật cao quanh góc ghim trên trái làm lộ cả nửa dưới tờ sau, các dòng chữ thụt vào lề, rồi giấy sập xuống nảy một nhịp, quán tính văng từng dòng chữ chạy ra lần lượt",
  spec: spec(1000, {
    truoc: { o: "9 7.6667", r: "125O 5, 380O -23, 435L -23, 580F 2, 660O 6, 820G -1.5, 940G 0", ty: "125O .6, 380O -1, 435L -1, 580F 0", tx: "125O -.4, 380O .4, 435L .4, 580F 0" },
    sau: { o: "9 17.6667", tx: "125L 0, 380O -2.5, 565L -2.5, 660O .2, 840G 0", ty: "565L 0, 660O 1.2, 840G 0", r: "125L 0, 380O 1.5, 565L 1.5, 660O -2, 840G 0" },
    d1: dongVang(10.6667, 11, { co: 0.5, rut: 200, chay: 455, lau: 150, to: 1.12, day: 0.1 }),
    d2: dongVang(10.6667, 14.3333, { co: 0.52, rut: 210, chay: 515, lau: 160, to: 1.15 }),
    d3: dongVang(10.6667, 17.6667, { co: 0.52, rut: 220, chay: 580, lau: 170, to: 1.15 }),
  }, { tron: true }),
  ve: goc.ve,
};
