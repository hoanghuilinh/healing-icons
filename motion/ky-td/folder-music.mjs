import { spec } from "./_td.mjs";
import goc, { notBia } from "../ky/folder-music.mjs";
const DUR = 1080;
export default {
  y: "Nốt nhạc ngả ra ngoài lấy đà rồi văng hẳn sang trái, bật trả sang phải và gõ đầu nốt xuống sàn, cờ quất trễ như dải vải; tấm bìa nhảy bật khỏi mặt bàn theo nốt, dậm bẹp xuống đúng phách mạnh rồi nhảy thêm một nhịp nhỏ",
  spec: spec(DUR, notBia(DUR, {
    lac: "150O 9, 185L 9, 385S -25, 595S 17, 775S -8, 950S 0", go: "150O .3, 385S -2.4, 520F .8, 650S -.9, 790S 0", dx: "150O .6, 385S -.9, 595S 1.2, 775S 0",
    co1: "175O -7, 300S 18, 460S -18, 655S 14, 835S -6, 1000S 0", co2: "188O -3, 313S 7, 473S -7, 668S 5, 848S -3, 1007S 0",
    than: { o: "12 21.3333", ty: "205L 0, 385O -3.6, 520F 0, 610L 0, 710O -1.1, 805F 0", sy: "70L 1, 165S .87, 205L .87, 320O 1.07, 440G 1, 520F 1, 600O .8, 710G 1.03, 805F 1, 865O .93, 980G 1", sx: "70L 1, 165S 1.03, 205L 1.03, 320O .97, 440G 1, 520F 1, 600O 1.06, 710G .99, 805F 1, 865O 1.02, 980G 1" },
  }), { tron: true }),
  ve: goc.ve,
};
