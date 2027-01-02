import { spec } from "./_td.mjs";
import goc from "../ky/copies-2.mjs";
export default {
  y: "Máy dập: vạch dưới rơi nghiêng nện góc trái nóc hộp làm hộp chúi trái, vạch trên nện tiếp bên phải làm hộp chúi phải, rồi hộp nhảy dựng khỏi sàn hất hai vạch bay chao trên cao, cả ba rơi về cách đều",
  spec: spec(1000, {
    hop: { o: "12 21.3333", ty: "190L 0, 260O 1.4, 330L 1.4, 400O 2.6, 450L 2.6, 590O -3, 630L -3, 750F .5, 860G 0", sy: "190L 1, 240O .9, 320G .97, 380O .86, 450L .86, 540O 1.06, 700G 1, 750L 1, 790O .94, 900G 1", r: "190L 0, 260O -7, 330L -7, 400O 6, 450L 6, 560O 0" },
    duoi: { o: "12 6.3333", ty: "90O -1.6, 190F .8, 260O 2.1, 330L 2.1, 400O 4.8, 450L 4.8, 590O -3.9, 605L -3.9, 755F .2, 890G 0", r: "90O 0, 190F -7, 260L -7, 330L -7, 400O 6, 450L 6, 560O -6, 650S 4, 755F 0" },
    tren: { o: "12 2.3333", ty: "90O -1, 105L -1, 330F 2.6, 400O 5.7, 450L 5.7, 600O -4, 630L -4, 785F .2, 940G 0", r: "190L 0, 330F 8, 400L 6, 450L 6, 560O 7, 690S -5, 785F 0" },
  }, { tron: true }),
  ve: goc.ve,
};
