import { spec } from "./_td.mjs";
import goc, { tenCo } from "../ky/clipboard-arrow-out.mjs";
import { bangHo } from "../ky/clipboard-arrow-in.mjs";
import { boKep } from "../ky/clipboard-content.mjs";
export default {
  y: "Mũi tên co sâu vào lòng bảng như lò xo, tấm bảng rướn theo và lùn xuống, rồi mũi tên phóng vọt hẳn ra ngoài mép phải, tấm bảng giật lùi ngả ngửa ra sau, kẹp nảy tung, rồi bảng chậm rãi chao về đón mũi tên",
  spec: spec(1020, {
    ...tenCo("180O -1.4, 255L -1.4, 405F 5.9, 470O 6.4, 525L 6.4, 745G -.9, 900G 0", "180O -3.3, 240L -3.3, 360F 0"),
    ...bangHo("12 22", { r: "180O 4, 255L 4, 435O -15, 530L -15, 765G 3, 930G 0", tx: "255L 0, 435O -1, 530L -1, 765G 0", ty: "255L 0, 435O -.6, 530L -.6, 765G 0", sy: "180O .93, 250L .93, 390O 1.04, 560G 1" }, "170L 0, 330G .2, 560L .2, 740G 0", "170L 0, 330G .14, 395L .14, 480G .085, 610L .085, 770G 0", { tx: "290L 0, 400G 6, 610L 6, 740G 0" }),
    ...boKep({ ty: "270L 0, 390O -1.3, 520F 0", r: "260L 0, 400O 14, 530G 0, 700G -7, 880G 0", mo: [[265, 340, 740, 880]] }),
  }, { tron: true }),
  ve: goc.ve,
};
