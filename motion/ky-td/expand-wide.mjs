import goc, { danXep } from "../ky/expand-wide.mjs";
export default {
  y: "Đàn xếp kéo hết tay: hai bên ép sát làm khung cao vọt lên, người chơi ngả sang trái xoè phía trên thật rộng như nan quạt, rồi ngả sang phải mở nốt phía dưới trong khi phía trên khép bớt, ép lại một nhịp rồi yên",
  spec: danXep(1020, {
    tren: "180S -2.45, 220L -2.45, 365O 4.1, 430L 4.1, 580S .2, 770G -.5, 960G 0", duoi: "180S -.9, 290L -.9, 365S -2, 430L -2, 580O 4, 650L 4, 810G -.6, 970G 0",
    cao: "180S 3.3, 220L 3.3, 385O -1.1, 620L -1.1, 790G .8, 960G 0", quay: "180S 3, 220L 3, 365O -8, 430L -8, 580S 8, 640L 8, 800G -1.5, 950G 0",
  }),
  ve: goc.ve,
};
