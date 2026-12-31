import { spec } from "./_td.mjs";
import goc, { tenPhong } from "../ky/archive-export.mjs";
const D = 1040;
export default {
  y: "Mũi tên nén sâu ép khay bẹp rúm, rồi phóng vọt lên khỏi miệng khay hất tung hai vách, khay bị giật bay khỏi mặt đất theo sau; cả hai rơi xuống, khay bẹp một cái và hai vách sập lại",
  spec: spec(D, {
    ...tenPhong(D, [0, -1], 7.3333, 4, "180O -4.2, 225L -4.2, 360F 4.6, 465O 5.4, 690F 0, 760O -1.5, 880G .2, 980G 0", "180O -1.5, 250L -1.5, 420G 3.3, 465O 4.1, 690F 0, 760O -1.1, 880G .2, 980G 0"),
    khay: { o: "12 21.3333", ty: "180O .9, 310L .9, 475O -3.1, 500L -3.1, 670F 0", sy: "180O .82, 310L .82, 410O 1.12, 510G 1, 670L 1, 740O .82, 870G 1.03, 980G 1", sx: "180O 1.05, 310L 1.05, 410O .96, 510G 1, 670L 1, 740O 1.05, 870G .99, 980G 1" },
    mieng: { o: "12 15", up: "khay", ty: "180O 1, 310L 1, 420O -1.3, 480L -1.3, 680F .1, 750O 1, 880G -.2, 990G 0" },
    ...Object.fromEntries([["trai", "3.6667 13.6667", "r", -1], ["phai", "20.3333 13.6667", "r", 1], ["traid", "2.6667 14.6667", "k", 1], ["phaid", "21.3333 14.6667", "k", -1]].map(([n, o, k, d]) => [n, { o, up: "khay", [k]: `250L 0, 355O ${13 * d}, 490L ${12 * d}, 690F 0, 770O ${3 * d}, 910G 0` }])),
  }, { tron: true }),
  ve: goc.ve,
};
