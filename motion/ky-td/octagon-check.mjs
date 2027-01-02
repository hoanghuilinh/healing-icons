import { gapGiay } from "../ky/octagon-check.mjs";
export default {
  y: "Trò gấp giấy đông tây nam bắc: bốn cạnh thẳng thụt vào cho bốn góc chéo hé ra một chút, rồi biển há toang ra theo bốn hướng thẳng thành hình thoi lớn, chập lại há ra theo bốn góc chéo thành gần ô vuông, dấu tích lắc sang trái rồi sang phải theo từng nhịp, biển khép cạch về tám cạnh và tích chốt thẳng",
  ...gapGiay(960, { thang: [4.5, -1.3], cheo: [3.2, -0.5] }, {
    ha: "110S -.2, 140L -.2, 300G 1, 355L 1, 525G -1, 580L -1, 735S .15, 870S 0",
    ca: { r: "140L 0, 300S -7, 355L -7, 525S 9, 585L 9, 745S -2, 880S 0" },
    tich: { r: "110S 5, 140L 5, 310G -15, 365L -15, 535G 14, 595L 14, 760S -4, 890S 0", s: "110S .94, 140L .94, 310S 1.08, 365L 1.08, 440S 1, 535S 1.08, 595L 1.08, 760S .97, 890S 1" },
  }),
};
