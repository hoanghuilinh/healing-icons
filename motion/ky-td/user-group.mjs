import { spec } from "./_td.mjs";
import goc, { ben } from "../ky/user-group.mjs";
const [nguoi1, nguoi2] = ben([18.3333, 21.3], { s: "150O 1, 200L 1, 420S .95, 550L .95, 770G 1", tx: "150O -.5, 200L -.5, 420S 2.2, 550L 2.2, 750G .1, 860G 0", ty: "150O .1, 200L .1, 420S -.2, 550L -.2, 770G 0", r: "150O -1.8, 200L -1.8, 420S 10, 550L 10, 750G .6, 860G 0" });
export default {
  y: "Người giữa lùi sâu nép vào giữa hai người sau, rồi sải bước lao lên phía trước to hẳn ra, hai người sau bị chen bật ngả sang hai bên, người giữa lùi về hàng thì họ khép lại",
  spec: spec(940, {
    giua: { o: "12 23.3333", s: "150O .82, 200L .82, 440S 1.2, 550L 1.2, 770G .98, 880G 1", ty: "150O -1.8, 200L -1.8, 310S -.9, 440F 3, 550L 3, 770G .1, 880G 0" },
    than0: { o: "12 23.3333", up: "giua" },
    dau0: { o: "12 8", up: "giua", ty: "130O -.22, 200L -.22, 380G -.2, 550L -.2, 710G 0" },
    nguoi1, nguoi2,
    than1: { o: "5.6667 21", up: "nguoi1" }, dau1: { o: "5.6667 6", up: "nguoi1", tx: "230L 0, 470S -.8, 580L -.8, 780G 0", ty: "300L 0, 420S -.1, 580L -.1, 780G 0" },
    than2: { o: "18.3333 21", up: "nguoi2" }, dau2: { o: "18.3333 6", up: "nguoi2", tx: "230L 0, 470S .8, 580L .8, 780G 0", ty: "300L 0, 420S -.1, 580L -.1, 780G 0" },
  }),
  ve: goc.ve,
};
