import { spec } from "./_td.mjs";
import { HINH, TO, khungMem } from "../ky/rect-login.mjs";
import { tenManh } from "../ky/arrow-down-to-line.mjs";
const DUR = 1150;
const K = khungMem(DUR, HINH, {
  khe: "50O 2, 266.667L 2, 333.333F -4.3, 616.667L -4.3, 650O 2, 900L 2, 1016.667S -.1, 1083.333S 0",
  cPhai: "233.333L 0, 300O 1.4, 383.333S .4, 583.333L .4, 633.333S 1.9, 733.333O -.5, 766.667L -.5, 916.667S .2, 1066.667S 0",
  cTren: "300L 0, 383.333S 1.1, 483.333S -.5, 583.333S .5, 633.333S 1.1, 733.333O -.3, 766.667L -.3, 916.667S 0", cDay: "300L 0, 383.333S -.5, 483.333S 1.1, 583.333S .5, 633.333S 1.1, 733.333O -.3, 766.667L -.3, 916.667S 0",
  tren: "300L 0, 383.333S -1.4, 483.333S 1.4, 583.333S 0, 633.333S -1, 733.333O .8, 766.667L .8, 950S -.2, 1066.667S 0", day: "300L 0, 383.333S -1.4, 483.333S 1.4, 583.333S 0, 633.333S 1, 733.333O -.8, 766.667L -.8, 950S .2, 1066.667S 0",
}, { sai: 0.36, khung: { o: "12 12", tx: "133.333S 1.2, 166.667L 1.2, 283.333F -1.8, 400S 0, 583.333S 0, 633.333S -.6, 733.333O 3.4, 766.667L 3.4, 950S -.4, 1083.333S 0" } });
export default {
  y: "Máy nuốt chửng: miệng khe há to, mũi tên bay tọt cả đuôi vào trong thì môi ngậm kín lại, máy nhai trệu trạo đội nóc lên rồi trĩu đáy xuống, phồng căng hết cỡ rồi ợ một cái phun mũi tên bắn ngược ra ngoài, máy giật lùi, rồi cả hai về chỗ",
  spec: spec(DUR, {
    ...K.bp,
    ...tenManh(DUR, HINH.ten, {
      mui: "150S -5, 166.667L -5, 283.333F 1.9, 383.333S 1.6, 641.667S 1.8, 733.333O -5.2, 766.667L -5.2, 966.667S .5, 1083.333S 0", duoi: "150S -4.4, 166.667L -4.4, 283.333F 7.2, 641.667L 7.2, 733.333O -4.5, 766.667L -4.5, 966.667S .4, 1083.333S 0",
      y: "300L 0, 383.333S -1.5, 483.333S 1.5, 583.333S 0", cup: "50O 9, 900L 9, 1033.333S 0",
    }),
  }, { tron: true }),
  ve: K.ve(TO),
};
