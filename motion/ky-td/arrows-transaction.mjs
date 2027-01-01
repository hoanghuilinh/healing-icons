import goc, { chuyen } from "../ky/arrows-transaction.mjs";
export default {
  y: "Ngạnh tên trên vung ra rồi gạt đồng xu bay vồng sang phải, ngạnh tên dưới ngả ra đỡ, bị đẩy trôi ra xa rồi hất trả, xu lộn vồng xuống sang trái đẩy tên trên vọt đi rồi lăn về giữa",
  spec: chuyen(1000,
    { mui: "160S 3.2, 185L 3.2, 380S -3.2, 420L -3.2, 495S 0, 570O 3.2, 615L 3.2, 940G 0", duoi: "160S 2, 185L 2, 380S -3.4, 420L -3.4, 495S 0, 570O 1.8, 615L 1.8, 940G 0", xoe: "160S 7.5, 185L 7.5, 380S -8, 420L -8, 495S 0, 570O 12, 615L 12, 940G 0" },
    { mui: "270L 0, 390O 3.2, 425L 3.2, 615S -3.2, 655L -3.2, 880G .4, 970G 0", duoi: "270L 0, 390O 1.8, 425L 1.8, 615S -3.6, 655L -3.6, 880G .4, 970G 0", xoe: "270L 0, 390O 12, 425L 12, 615S -8, 655L -8, 880G 1, 970G 0" },
    { tx: "225L 0, 390S 4.7, 430L 4.7, 585G -4.7, 620L -4.7, 890G .5, 980G 0", ty: "275L 0, 425S -1.3, 440L -1.3, 595G 1, 620L 1, 745S 0" }),
  ve: goc.ve,
};
