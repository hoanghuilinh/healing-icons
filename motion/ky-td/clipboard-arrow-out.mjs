import { spec } from "./_td.mjs";
import goc, { tenCo } from "../ky/clipboard-arrow-out.mjs";
import { bangHo } from "../ky/clipboard-arrow-in.mjs";
import { boKep } from "../ky/clipboard-content.mjs";
export default {
  y: "Mũi tên co sâu vào lòng bảng như lò xo, tấm bảng rướn theo và lùn xuống, rồi mũi tên phóng vọt hẳn ra ngoài mép phải, tấm bảng giật lùi ngả ngửa ra sau, kẹp nảy tung, rồi bảng chậm rãi chao về đón mũi tên",
  spec: spec(1020, {
    ...tenCo("180O -1.4, 255L -1.4, 405F 5.5, 470O 5.9, 545L 5.9, 780G -.8, 920G 0", "180O -3, 240L -3, 360F 0"),
    ...bangHo("12 22", { r: "180O 4, 285L 4, 455O -15, 505L -15, 735G 3, 930G 0", tx: "285L 0, 455O -1, 505L -1, 735G 0", ty: "285L 0, 455O -.6, 505L -.6, 735G 0", sy: "180O .93, 250L .93, 390O 1.04, 560G 1" }, "170L 0, 330G .2, 560L .2, 740G 0", "265L 0, 335G .13, 385L .13, 460G .06, 660L .06, 800G 0", { tx: "290L 0, 400G 6, 610L 6, 740G 0" }),
    vat: { o: "19 20", up: "bang", op: "270L 0, 320L 1, 700L 1, 760L 0" },
    ...boKep({ ty: "270L 0, 390O -1.3, 520F 0", r: "260L 0, 400O 14, 530G 0, 700G -7, 880G 0", mo: [[265, 340, 570, 625]] }),
  }, { tron: true }),
  ve: goc.ve,
};
