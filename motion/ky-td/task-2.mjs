import { spec } from "./_td.mjs";
import goc, { dongChay } from "../ky/task-2.mjs";
const DUR = 900;
export default {
  y: "Nút tròn bị ấn lún sâu và kéo lùi, dấu nhắc và gạch dưới dồn sang trái, rồi nút bật phồng lao hẳn sang phải theo dòng lệnh vừa phóng dài, dấu nhắc đuổi theo đẩy đuôi dòng, nút lăn về chỗ và nảy nhẹ",
  spec: spec(DUR, {
    bong: { o: "12 12", s: "165S .82, 200L .82, 360O 1.1, 500G 1, 700G 1", tx: "165S -1.3, 200L -1.3, 375O 3.3, 475L 3.3, 680S -.5, 850G 0" },
    nhac: { o: "9.3333 12.3333", up: "bong", tx: "165S -1, 200L -1, 345L -1, 395L -1, 510O 1.15, 690G -.3, 860G 0" },
    ...dongChay(DUR, { trai: "165S -1.8, 200L -1.8, 345L -1.5, 395L -1.5, 510O .7, 690G -.15, 860G 0", phai: "165S -1.8, 200L -1.8, 350O 1.3, 475L 1.3, 690G -.15, 860G 0", cao: "200L 0, 350O -.4, 475L -.4, 680G 0" }),
  }, { tron: true }),
  ve: goc.ve,
};
