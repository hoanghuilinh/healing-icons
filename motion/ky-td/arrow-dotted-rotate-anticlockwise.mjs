import { chamSong } from "../ky/arrow-dotted-rotate-anticlockwise.mjs";
import goc from "../ky/arrow-dotted-rotate-anticlockwise.mjs";
export default {
  y: "Mũi tên vòng rụt sâu về sau rồi quất mạnh tới, tám chấm bắn vọt ra ngoài lần lượt như nước toé, cả vòng dạt ngược phía chấm đang bắn, sóng tới đuôi thì hích mũi nhích thêm một nấc rồi yên",
  spec: chamSong(1000, {
    mui: "180S -38, 205L -38, 314S 15, 345L 15, 470S 0, 590L 0, 660O 5, 880S 0", bot: "180S 31, 215L 31, 350S 0, 580L 0, 655O 10, 820S 0",
    song: { t: 250, cach: 42, nhay: 4, len: 85, xuong: 150, qua: 0.6 }, het: 940,
    root: { tx: "180S -1.4, 210L -1.4, 350S 1.5, 480S .6, 640S -1.4, 800S .3, 930S 0", ty: "180S .4, 350S 0, 490S -1.6, 660S -.3, 800S .2, 930S 0", r: "180S 3, 340S -4, 640S -1, 820S 0" },
  }),
  ve: goc.ve,
};
