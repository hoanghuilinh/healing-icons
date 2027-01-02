import { spec } from "./_td.mjs";
import goc from "../ky/cloud-download.mjs";
const DUR = 1060;
export default {
  y: "Mây ngậm mũi tên nhích lên rồi buông tay, mũi tên rơi vọt hẳn qua đáy khung, mây nhẹ bỗng bật cao qua nóc, hai bên khựng lại xa nhau rồi kéo nhau về",
  spec: spec(DUR, {
    ten: { o: "12 19", ty: "150S -1.6, 172L -1.6, 370F 6.5, 480O 7.4, 800S -.4, 980S 0", sy: "150S .92, 172L .92, 370F 1.06, 480O 1" },
    // Bản tô: mũi tên nằm cao hơn trong mây nên rơi xa hơn mới tuột hẳn ra ngoài.
    tent: { o: "12 16.6667", ty: "150S -1.4, 172L -1.4, 385F 8.4, 490O 10, 800S -.4, 980S 0", sy: "150S .92, 172L .92, 385F 1.06, 490O 1" },
    may: { o: "12 20", ty: "150S -.3, 340L -.3, 510O -4.7, 570S -4.6, 830S .4, 1000S 0", sy: "150S .95, 340L .95, 490O 1.07, 640S 1, 830S .97, 1000S 1", sx: "150S 1.02, 340L 1.02, 490O .97, 640S 1, 830S 1.01, 1000S 1" },
  }, { tron: true }),
  ve: goc.ve,
};
