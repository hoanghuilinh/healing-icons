import { doNhanh, doRap } from "../ky/sidebar-left-2.mjs";
export default {
  y: "Bị xô ngã rồi bật dậy: ngăn cao đứng trong hộp ngả ra sau, rồi đổ rạp sang phải nằm dài trên sàn, sức nặng làm cả hộp chúi hẳn góc phải xuống, ngăn bật phắt dậy hất hộp nhổm trở lại, lảo đảo rồi đứng yên",
  ...doRap(1020, {
    ngan: { r: `135S -7, 155L -7, ${doNhanh(155, 380, -7, 90)}, 445O 79, 510F 90, 575L 90, 770S -6, 875S 2, 965S 0`, tx: "160L 0, 380S -.55, 575L -.55, 770S 0", ty: "160L 0, 380F .9, 575L .9, 765S 0" },
    hop: { o: "12 20.3333", r: "377L 0, 480O 9, 580L 9, 780S -4, 890S 1, 975S 0", tx: "377L 0, 485O 2.4, 580L 2.4, 780S -.8, 905S 0", ty: "600L 0, 705S -1.6, 800F 0" },
  }),
};
