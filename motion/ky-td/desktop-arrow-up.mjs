import { spec } from "./_td.mjs";
import goc, { manHo } from "../ky/desktop-arrow-up.mjs";
import { tenMan } from "../ky/desktop-arrow-down.mjs";
const TEN = tenMan("185O 2.7, 230L 2.7, 370F -4.6, 455O -5.3, 510L -5.3, 740G .7, 890G 0", "185O .74, 230L .74, 345F .95, 455O 1.04, 510L 1.04, 740G .94, 890G 1", 3.6667, { up: "man" });
export default {
  y: "Mũi tên nén sâu ép màn hình lún xuống cổ chân, rồi phóng vọt hẳn lên khỏi mép trên, cú giật làm màn ngả lật sang một bên, đế chân nhổm mép lên, màn lắc sang bên kia rồi chao về, mũi tên rơi xuống đúng chỗ",
  spec: spec(1080, {
    ...TEN, tend: TEN.ten,
    ...manHo({ r: "255L 0, 425O -13, 460L -13, 650S 8.5, 820S -3, 960S 0", tx: "255L 0, 425O -.4, 460L -.4, 650S .3, 820S 0", ty: "185O .62, 245L .62, 420O -.3, 650G 0", sy: "185O .9, 245L .9, 400O 1.05, 600G 1", sx: "185O 1.03, 245L 1.03, 400O .98, 600G 1" }, "100L 0, 240G .072, 600L .072, 780G 0"),
    cot: { o: "12 20.3333", r: "255L 0, 425O 5, 460L 5, 650S -3, 820S 1, 960S 0" },
    de: { o: "12 20.3333", sx: "185O 1.15, 245L 1.15, 400O 1", r: "255L 0, 425O -7, 460L -7, 650S 4.5, 820S -1.5, 960S 0" },
  }, { tron: true }),
  ve: goc.ve,
};
