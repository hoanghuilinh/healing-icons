import goc, { doanTau } from "../ky/arrow-dashed-rotate-clockwise.mjs";
export default {
  y: "Đầu tàu lùi húc các toa dồn khít, cả vòng co lại, rồi kéo vọt đi: đang chạy nhanh thì từng toa văng ra ngoài đường ray như tàu lượn vào cua, tới ga đầu tàu phanh, các toa rơi về ray, dồn lên rồi giãn về chỗ",
  spec: doanTau(1000, {
    cuoi: "235L 0, 722S 378, 890G 360",
    don: ["120O 1, 215L 1, 330G 0, 635L 0, 728S .55, 870G 0", "35L 0, 145O 1, 245L 1, 360G 0, 645L 0, 738S .55, 880G 0", "65L 0, 170O 1, 275L 1, 390G 0, 655L 0, 748S .55, 895G 0", "95L 0, 195O 1, 305L 1, 420G 0, 665L 0, 758S .55, 910G 0"],
    vang: ["280L 0, 430S 2.2, 520L 2.4, 660S 0", "310L 0, 460S 2.6, 545L 2.7, 685S 0", "340L 0, 490S 3, 570L 3, 710S 0", "370L 0, 515S 3.3, 595L 3.3, 740S 0"],
    s: "170S .94, 225L .94, 450S 1.05, 580L 1.05, 720S .98, 860G 1", canh: "1L 0", het: 940,
  }),
  ve: goc.ve,
};
