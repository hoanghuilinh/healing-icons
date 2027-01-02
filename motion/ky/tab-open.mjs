import { theTab } from "./tab-close.mjs";
export const T = { chop: [12, 2.3333], canh: [[8.6667, 5.6667], [15.3333, 5.6667]], duoi: [12, 9.6667] };
/** Thẻ càng cao thì nóc càng khum, thân càng thon; thẻ thụt thì thân lùn và bè ra. */
export const DANG = (h) => [h, h > 1.2 ? -Math.min(3, (h - 1.2) * 1.05) : 0, h * (h < 0 ? 1.15 : 0.22), h * (h < 0 ? -2 : -0.4)];
export default {
  y: "Thẻ mới chui ra khỏi thân: thẻ nhỏ thụt nhẹ rồi nhú lên một nấc chạm đuôi mũi tên, kẹt lại một nhịp, rồi bật cao hẳn lên, thân bị rút nên thon lại, nóc thẻ vồng lên hất mũi tên tót lên sát trần, rồi thẻ rơi về, thân xoè ra đỡ, mũi tên đáp xuống sau",
  ...theTab(920, T, {
    h: "105S -.6, 135L -.6, 205O 1.05, 275L 1.05, 345F 3.3, 385O 3.9, 455L 3.9, 585S -.6, 625L -.6, 760S 0", theo: DANG,
  }, { mui: "185L 0, 225O .5, 275L .5, 345F 1, 400O 1.18, 480L 1.18, 640S -.9, 800S 0", duoi: "180L 0, 225O .45, 275L .45, 345F 2.9, 400O 3.2, 470L 3.2, 650S -1, 810S 0", cup: "275L 0, 360O -10, 450L -10, 620S 6, 790S 0" }, "duoi"),
};
