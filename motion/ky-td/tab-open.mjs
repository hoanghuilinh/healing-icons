import { DANG, T } from "../ky/tab-open.mjs";
import { theTab } from "../ky/tab-close.mjs";
export default {
  y: "Thẻ mới chui ra khỏi thân: thẻ nhỏ thụt nhẹ rồi nhú lên một nấc chạm đuôi mũi tên, kẹt lại một nhịp, rồi vọt cao hẳn lên, thân bị rút thon hẳn lại, nóc thẻ khum tròn hất mũi tên bay lên, rồi thẻ tụt về, thân xoè ra đỡ, mũi tên rơi xuống sau",
  ...theTab(1000, T, { h: "110S -.9, 140L -.9, 215O 1.3, 285L 1.3, 365F 4.9, 410O 5.8, 480L 5.8, 630S -.85, 680L -.85, 830S 0", theo: DANG, nac: [0.42] },
    { mui: "195L 0, 240O .8, 285L .8, 365F 3.3, 425O 4.7, 495L 4.7, 690S -1, 860S 0", duoi: "190L 0, 240O .7, 285L .7, 365F 4.3, 425O 5.6, 490L 5.6, 700S -1.1, 870S 0", cup: "285L 0, 385O -12, 485L -12, 670S 8, 850S 0" }, "duoi"),
};
