import goc, { banGap } from "../ky/picnic-table.mjs";
export default {
  y: "Có người ngồi phịch xuống băng ghế trái làm cả bàn bập bênh chổng hẳn lên bên phải, người thứ hai ngồi xuống bên kia thì bàn dập về, hai chân xoạc rộng, bàn nảy khỏi mặt cỏ một chút rồi đứng vững",
  spec: banGap(980, {
    doai: [[110, "O", 5], [150, "L", 5], [310, "G", 0], [555, "L", 0], [635, "O", 17], [740, "G", -2], [830, "F", 0], [875, "O", 3], [955, "G", 0]],
    dua: "110O -5, 150L -5, 310G 6, 400G 8, 555F 0, 635O -17, 740G 2, 830F 0, 875O -3, 955G 0",
    ngh: [[135, "L", 0], [360, "O", -19], [415, "L", -19], [555, "F", 0]],
    nhac: "660L 0, 750O -1.8, 830F 0", ghe: 1.5,
  }),
  ve: goc.ve,
};
