import goc, { T } from "../ky/circle-arrow-left.mjs";
import { nhipLan } from "../ky/circle-arrow-right.mjs";
export default {
  y: "Mũi tên lùi tông đuôi vào thành phải đẩy cả vòng lăn ngược, thân dồn như lò xo bị nén, bật phóng sang đập thành trái, xô cả vòng lăn vọt khỏi khung, mũi tên chúi theo vòng đang lăn rồi cả hai lăn chậm về",
  spec: nhipLan(T, 1000, {
    mui: "160S -2.35, 285S -3.5, 305L -3.5, 495S 2, 605S 1.6, 630L 1.6, 860S -.3, 960G 0",
    duoi: "160S -2.4, 285S -1.9, 305L -1.9, 495S 2, 605S 2.9, 630L 2.9, 860S -.4, 960G 0",
    xoe: "160S 0, 285S -6, 305L -6, 495S -8, 605S 9, 630L 9, 860S -2, 960G 0",
    goc: "475L 0, 620S -11, 640L -11, 860S 3, 970G 0",
    dat: "155L 0, 285S -3.1, 305L -3.1, 435S 0, 470L 0, 610S 5.4, 635L 5.4, 875S -.6, 970G 0",
    doc: "155L 0, 285S -.05, 305L -.05, 435S 0, 470L 0, 575S -.075, 635L -.07, 860S .02, 970G 0",
    ngang: "155L 0, 285S .03, 305L .03, 435S 0, 470L 0, 575S .05, 635L .045, 860S -.012, 970G 0",
  }),
  ve: goc.ve,
};
