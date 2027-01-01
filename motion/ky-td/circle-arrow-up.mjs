import goc, { T } from "../ky/circle-arrow-up.mjs";
import { nhipLan } from "../ky/circle-arrow-right.mjs";
export default {
  y: "Như khinh khí cầu: mũi tên trĩu xuống, vòng bẹp ngồi trên đất, rồi tên bốc lên đội nóc vòng, kéo cả vòng bay khỏi khung, chao nghiêng qua lại trong gió rồi hạ xuống đất, đáy vòng lún nhẹ",
  spec: nhipLan(T, 1100, {
    dat: "20L 0, 200S -.62, 225L -.62, 340S 0, 605S 4.7, 635L 4.7, 990S -.34, 1080G 0",
    doc: "20L 0, 200S -.065, 225L -.065, 340S 0, 450S .06, 605S 0, 990S -.035, 1080G 0",
    ngang: "20L 0, 200S .045, 225L .045, 340S 0, 450S -.04, 605S 0, 990S .024, 1080G 0",
    goc: "280L 0, 460S 9, 710S -9, 950S 3, 1080G 0",
    mui: "200S -1.5, 225L -1.5, 375S 2.5, 605S 2.3, 635L 2.3, 990S -.3, 1080G 0",
    duoi: "200S -.6, 225L -.6, 375S 1.5, 605S 2.3, 635L 2.3, 990S -.4, 1080G 0",
    xoe: "200S 6, 225L 6, 375S -9, 605S 0, 635L 0, 990S 3, 1080G 0",
  }),
  ve: goc.ve,
};
