import { spec } from "./_td.mjs";
import goc, { phongBia, lanBia } from "../ky/folder-send.mjs";
const DUR = 1020;
export default {
  y: "Mũi tên lùi sâu vào bìa, tấm bìa cứng khuỵu hẳn xuống ngả ra sau, rồi mũi tên phóng vọt khỏi góc, tấm bìa nhảy chồm theo bám sát đuôi, chúi trên góc đáy phải, hụt đà đổ ập về sau và nẩy một cái",
  spec: spec(DUR, phongBia(DUR, {
    v: 5,
    dau: "200S -3.6, 250L -3.6, 375F 2.4, 460O 3.4, 530L 3.4, 750G -.4, 890G 0", duoi: "200S -1.7, 270L -1.7, 355F -.2, 460O 4.6, 530L 3.8, 750G -.6, 890G 0",
    than: lanBia(DUR, { r: "200S -7, 255L -7, 370S 0, 410L 0, 540O 15, 580L 15, 735F 0, 815O -3, 930G 0", tx: "200S -.8, 255L -.8, 375S 0, 410L 0, 540O 2, 580L 2, 750G -.3, 910G 0", nay: "405L 0, 505O -1.5, 615F 0", sy: "200S .82, 255L .82, 385O 1.06, 520G 1, 730L 1, 785O .88, 890G 1.02, 975G 1", sx: "200S 1.05, 255L 1.05, 385O .98, 520G 1, 730L 1, 785O 1.04, 890G 1" }),
  }), { tron: true }),
  ve: goc.ve,
};
