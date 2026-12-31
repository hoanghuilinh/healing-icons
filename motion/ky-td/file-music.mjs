import { spec } from "./_td.mjs";
import goc, { notLac } from "../ky/file-music.mjs";
import { gap } from "../ky/file.mjs";
const DUR = 1080;
export default {
  y: "Nốt nhạc ngả ra ngoài lấy đà rồi văng hẳn sang trái, bật trả sang phải thật rộng và gõ đầu nốt xuống sàn, lắc thêm một nhịp nhỏ, cờ quất trễ như dải vải; tờ giấy đu đưa nhún nhảy theo, tới phách gõ thì khuỵu sâu rồi bật lên",
  spec: spec(DUR, {
    ...notLac(DUR, {
      lac: "150O 9, 185L 9, 385S -25, 595S 17, 775S -8, 950S 0", go: "150O .3, 385S -2.2, 520F .8, 650S -.9, 790S 0", dx: "150O .6, 385S -.9, 595S 1.2, 775S 0",
      co1: "175O -7, 300S 18, 460S -18, 655S 14, 835S -6, 1000S 0", co2: "188O -3, 313S 7, 473S -7, 668S 5, 848S -3, 1007S 0",
      than: { o: "10 22.6667", r: "150O 1.5, 185L 1.5, 415S -7, 625S 3.2, 810S -2, 980S 0", ty: "185L 0, 400S -1.6, 520F 0", sy: "185L 1, 400S 1.04, 520F 1, 600O .89, 760S 1.03, 930S 1", sx: "185L 1, 400S .98, 520F 1, 600O 1.05, 760S .985, 930S 1" },
    }),
    ...gap(DUR, "210L 1, 390S 1.2, 610S .4, 780S 1.15, 990S 1"),
  }, { tron: true }),
  ve: goc.ve,
};
