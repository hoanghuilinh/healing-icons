import { spec } from "./_td.mjs";
import goc, { setDanh } from "../ky/moon-cloud-bolt.mjs";
const DUR = 1020;
export default {
  y: "Mây dồn mình nhấc lên rút tia sét theo, sét giáng một nhát sâu xuống dưới, mây bật nảy lên, trăng đang ghé nhìn thì giật bắn lên, ngửa hẳn ra sau rồi mới dè dặt lăn về chỗ",
  spec: spec(DUR, setDanh(DUR, {
    set: { ty: "190O -2.8, 235L -2.8, 340F 2.6, 385L 2.6, 600G -.3, 760G 0", sy: "190O .82, 235L .82, 340F 1.14, 385L 1.14, 600G .98, 760G 1", tx: "190O -.35, 235L -.35, 340F -.3, 385L -.3, 600G 0" },
    khep: "342L 0, 450O -2.75, 580L -2.75, 780G 0",
    khe: "342L 0, 385O 2.79, 560L 2.79, 700G 0",
    may: { sx: "190O .91, 235L .91, 345F 1.04, 460O .98, 680G 1", sy: "190O 1.02, 235L 1.02, 345F .87, 460O 1.07, 680G .98, 840G 1", ty: "190O -1.3, 235L -1.3, 345F .3, 460O -1.6, 680G .2, 840G 0" },
    trang: { ty: "190O -1.5, 342L -1.5, 470O -3, 530L -3, 780G .25, 940G 0", tx: "190O -.8, 342L -.8, 470O 3, 530L 3, 780G -.3, 940G 0", r: "190O 5, 342L 5, 470O -30, 530L -30, 780G 4, 940G 0" },
  }), { tron: true }),
  ve: goc.ve,
};
