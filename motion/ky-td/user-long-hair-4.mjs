import { spec } from "./_td.mjs";
import goc from "../ky/user-long-hair-4.mjs";
export default {
  y: "Con lắc Newton bằng hai búi tóc, đánh hết cỡ: búi trái kéo giãn ra rồi nện vào đầu, cả người bị hất ngả sang phải, búi phải văng vút ra, rơi về nện trả làm người ngả ngược lại, búi trái nảy thêm một nhịp rồi yên",
  spec: spec(1000, {
    root: { o: "12 22.3333", r: "170O -5, 200L -5, 295F -2, 425O 9, 590L 9, 715O -8, 775L -8, 925G 0" },
    dau: { o: "12 14.6667", r: "170O -3, 200L -3, 300L -3, 420O 8, 595L 8, 710O -7, 775L -7, 920G 0", ty: "295L 0, 350O .5, 450G -.7, 560L -.7, 598L -.6, 645O .4, 740G -.4, 880G 0" },
    mai: { o: "12 8.6667", up: "dau", tx: "170O -.8, 295L -.8, 415O 1.8, 590L 1.8, 705O -1.4, 775L -1.4, 910G 0" },
    bt: { o: "5.3333 2", up: "dau", tx: "175O -1.5, 205L -1.5, 295F .42, 345O .1, 600L .1, 720O -1.1, 755L -1.1, 865G .15, 945G 0", ty: "175O -1.4, 205L -1.4, 295F .42, 345O .1, 600L .1, 720O -.9, 755L -.9, 865G .15, 945G 0", s: "175O 1.18, 205L 1.18, 295F .9, 345O 1, 600L 1, 720O 1.1, 865G 1" },
    bp: { o: "18.6667 2", up: "dau", tx: "305L 0, 435O 1.5, 485L 1.5, 592F -.42, 645O -.1, 770L -.1, 890G 0", ty: "305L 0, 435O -1.4, 485L -1.4, 592F .42, 645O .1, 770L .1, 890G 0", s: "305L 1, 435O 1.2, 485L 1.2, 592F .9, 645O 1" },
    vai: { o: "12 22.3333", sy: "295L 1, 350O .9, 450G 1.08, 560L 1.08, 598L 1.05, 645O .92, 740G 1.04, 880G 1" },
  }, { tron: true }),
  ve: goc.ve,
};
