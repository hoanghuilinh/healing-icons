import { spec } from "./_dung.mjs";
import { NGHI, ten, veBo } from "./arrows-opposite-direction-x.mjs";
import { NEN } from "./arrows-reduce-diagonal.mjs";
const A = ten("a", [9.6667, 9.6667], [3.6667, 3.6667], [[3.6667, 9.6667], [9.6667, 3.6667]]);
const B = ten("b", [14.3333, 14.3333], [20.3333, 20.3333], [[14.3333, 20.3333], [20.3333, 14.3333]]);
/** Cả cặp quay quanh tâm (quay, độ) và cùng bị hút vào (mui, duoi); nen: khối phía sau. */
export const xoay = (dur, quay, hut, nen) => spec(dur, {
  ...NGHI(dur), vong: { o: "12 12", r: quay }, nen: { o: "12 12", deu: 90, ...nen },
  ...A.di(dur, { ...hut, up: "vong" }), ...B.di(dur, { ...hut, up: "vong" }),
}, { tron: true });
export default {
  y: "Hai tên bị cuốn vào tâm như nước xuống cống: vặn ngược một chút rồi xoáy trọn một vòng, càng vào gần càng ngắn và nhanh, khối phía sau bị cuốn theo một phần tư vòng, rồi cả hai nhả ra",
  spec: xoay(960, "130O -13, 640S 366, 800G 358.5, 920G 360",
    { mui: "130O -.8, 330G 1.8, 480L 1.8, 640G -.9, 800G .2, 920G 0", duoi: "130O -.3, 330G 4.6, 480L 4.6, 640G -.7, 800G .2, 920G 0" },
    { r: "140O -5, 210L -5, 690S 94, 840G 89.5, 940G 90", sx: "150O 1.03, 420G .88, 500L .88, 660G 1.04, 860G 1", sy: "150O 1.03, 420G .88, 500L .88, 660G 1.04, 860G 1" }),
  ve: veBo([
    { net: "M3.6667 9.6667H9.6667V3.6667M9.6667 9.6667 3.6667 3.6667", dong: A.net, to: "M9.6667 2.6667c-.552 0-1 .448-1 1v3.5853L4.3733 2.96c-.3907-.3907-1.024-.3907-1.4147 0s-.3907 1.024 0 1.4147l4.2933 4.2933H3.6667c-.552 0-1 .448-1 1s.448 1 1 1H9.6667c.552 0 1-.448 1-1V3.6667c0-.552-.448-1-1-1Z" },
    { phu: true, net: "M14.3333 20.3333V14.3333H20.3333M14.3333 14.3333 20.3333 20.3333", dong: B.net, to: "M16.748 15.3333h3.5853c.552 0 1-.448 1-1s-.448-1-1-1h-6c-.552 0-1 .448-1 1v6c0 .552.448 1 1 1s1-.448 1-1v-3.5853l4.2933 4.2933c.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933c.3907-.3907.3907-1.024 0-1.4147l-4.2933-4.2933Z" },
  ], NEN),
};
