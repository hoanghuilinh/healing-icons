import { spec } from "./_td.mjs";
import goc, { dongKy } from "../ky/license.mjs";
export default {
  y: "Hai dòng ký thụt vào lề rồi lần lượt chạy vụt ra, con dấu nhấc lên to hẳn, khựng một nhịp rồi đóng phập xuống góc làm tờ giấy bẹp xuống bàn, dòng chữ xô theo, rồi giấy nảy bật khỏi bàn và rơi về chỗ",
  spec: spec(1000, {
    to: { o: "12 21.6667", r: "200L 0, 400S -4, 495L -4, 565O 10, 600L 10, 730O -5, 755L -5, 870F 1, 960G 0", ty: "495L 0, 565O 1.4, 600L 1.4, 730O -3, 755L -3, 870F .4, 960G 0", sy: "495L 1, 560O .86, 600L .86, 725O 1.04, 870F .97, 970G 1", sx: "495L 1, 560O 1.05, 600L 1.05, 725O .99, 870F 1.01, 970G 1" },
    d1: { ...dongKy(7, { co: 0.65, rut: 140, chay: 150, lau: 150, to: 1.1 }), tx: "495L 0, 580O .6, 620L .6, 790G 0" }, d2: { ...dongKy(11, { co: 0.42, rut: 160, chay: 260, lau: 130, to: 1.02 }), tx: "495L 0, 590O .8, 630L .8, 800G 0" },
    dau: { o: "15.3333 16.6667", up: "to", ty: "120S .7, 165L .7, 340O -2, 450L -2, 495F 0", tx: "165L 0, 340O .75, 450L .75, 495F 0", s: "120S .84, 165L .84, 340O 1.22, 450L 1.22, 495F 1, 535O .74, 595L .74, 730G 1.1, 880G 1" },
  }, { tron: true }),
  ve: goc.ve,
};
