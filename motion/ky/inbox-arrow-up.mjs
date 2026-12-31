import { spec, net } from "./_dung.mjs";
import { veHop, khayHop } from "./inbox-arrow-down.mjs";
const TEN = "M12 11V4M8.6874 7.3333L12.0207 4L15.3125 7.3333", TEND = "M12 12V5M8.6874 8.3333L12.0207 5L15.3125 8.3333";
// Hai vách dừng thấp hơn inbox-arrow-down một chút để chừa chỗ cho đầu mũi tên.
const VACH = [["M8 3.6667H7.8173C6.72 3.6667 5.736 4.3387 5.3347 5.3587", "M7.3573 3.7067C6.452 3.8654 5.6787 4.4841 5.3347 5.3587"], ["M16 3.6667H16.1827C17.2787 3.6667 18.264 4.3373 18.6653 5.3587", "M16.6427 3.7067C17.548 3.8654 18.3213 4.4827 18.6653 5.3587"]];
const doi = (h) => VACH.reduce((s, [a, b]) => { if (!s.includes(a)) throw Error("vách khay của inbox-arrow-down đã đổi"); return s.replace(a, b); }, h);
const ve = veHop((c, s) => net("ten", s === "fill-duo" ? TEND : TEN, c));
export default {
  y: "Mũi tên nhún mình xuống miệng khay, đạp một phát rồi bật vọt lên khỏi khay; cả khay bị đạp lún bẹp xuống, hai vách bị hích bạt ra, rồi khay nảy bật trở lại đón mũi tên rơi về chỗ",
  spec: spec(880, {
    ten: { o: "12 11", ty: "170S 2.4, 215L 2.4, 390G -2.45, 435L -2.45, 600F .3, 675O .9, 830G 0", sy: "170S .84, 215L .84, 280O 1.04, 385G 1, 600L 1, 650O .94, 790G 1", sx: "170S 1.03, 215L 1.03, 275O .84, 310L .84, 420G 1" },
    ...khayHop({
      khay: { ty: "170S 1, 215L 1, 245O 1.5, 250L 1.5, 370G -.45, 430L -.45, 590F .2, 670O .7, 830G 0", sy: "170S .96, 215L .96, 245O .9, 250L .9, 370G 1.02, 590F 1, 670O .96, 810G 1", sx: "215L 1, 245O 1.03, 250L 1.03, 370G .99, 590G 1" },
      mieng: "170S .9, 215L .9, 240O 1.1, 340G -1.4, 430L -1.4, 590G .3, 670O .8, 810G 0", vach: "170S 2, 215L 2, 290O -8, 610L -8, 770G 1.5, 850G 0",
    }),
  }, { tron: true }),
  ve: Object.fromEntries(Object.entries(ve).map(([s, h]) => [s, s === "fill-duo" ? h : doi(h)])),
};
