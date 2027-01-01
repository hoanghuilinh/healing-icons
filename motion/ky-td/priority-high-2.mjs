import goc, { baCot } from "../ky/priority-high-2.mjs";
const nhay = (t) => `${390 + t}L 0, ${505 + t}O -3.4, ${545 + t}L -3.4, ${640 + t}F 0`;
export default {
  y: "Mức cao: ba cột vọt lên dồn dập từ thấp tới cao, cột cuối vọt mạnh tới mức kéo cả ba nhảy bổng khỏi mặt đất, rồi rơi xuống nối nhau ầm ầm, lún một nhịp",
  spec: baCot(960, [
    "95O 1, 130L 1, 275O -7.5, 545L -7.5, 640F 1.1, 820O 0",
    "185S 3, 215L 3, 375O -5.4, 565L -5.4, 660F 1.8, 850O 0",
    "280S 4.4, 305L 4.4, 480O -2.6, 585L -2.6, 680F 2.4, 880O 0",
  ], [nhay(0), nhay(20), nhay(40)]),
  ve: goc.ve,
};
