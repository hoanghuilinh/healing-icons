import { chamSong } from "../ky/arrow-dotted-rotate-anticlockwise.mjs";
import goc from "../ky/arrow-dotted-rotate-anticlockwise.mjs";
export default {
  y: "Mũi tên vòng rụt sâu về sau rồi quất mạnh tới, tám chấm bắn vọt ra ngoài lần lượt như nước toé, cả vòng dạt ngược phía chấm đang bắn, sóng tới đuôi thì hích mũi nhích thêm một nấc rồi yên",
  spec: chamSong(1000, {
    mui: "180S -38, 205L -38, 314S 14, 345L 14, 470S 0, 590L 0, 660O 5, 880S 0", bot: "180S 31, 215L 31, 350S 0, 580L 0, 655O 10, 820S 0",
    song: { t: 250, cach: 42, nhay: 2.6, len: 85, xuong: 150, qua: 0.6 }, het: 940,
    // Nền phình và dạt về phía chấm đang bắn, để chấm và cung không rời khỏi nền.
    nen: { s: "250L 1, 320O 1.03, 640S 1.03, 800S 1", tx: "250L 0, 320O -.8, 430S -.7, 545S .3, 640S 1, 800S 0", ty: "250L 0, 320O .1, 430S .8, 520S 1.1, 640S .4, 800S 0" },
    root: { tx: "180S -1.4, 210L -1.4, 350S 1.5, 480S .6, 640S -1.4, 800S .3, 930S 0", ty: "180S .4, 350S 0, 490S -1.6, 660S -.3, 800S .2, 930S 0", r: "180S 3, 340S -4, 640S -1, 820S 0" },
  }),
  ve: goc.ve,
};
