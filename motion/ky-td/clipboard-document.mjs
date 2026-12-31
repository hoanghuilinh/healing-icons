import { spec } from "./_td.mjs";
import goc from "../ky/clipboard-document.mjs";
export default {
  y: "Kẹp bật ngửa ra, tờ giấy trước tuột hẳn khỏi bảng, rơi chéo xuống và ngả nghiêng, bảng nhẹ đi nên bật ngả về phía kia, rồi tờ giấy lao vào lại, kẹp bập xuống giữ chặt làm cả bảng chúi theo",
  spec: spec(1020, {
    bang: { o: "3 18", tx: "165O .8, 215L .8, 440O -2, 515L -2, 675F .4, 850G 0", r: "165O 2, 215L 2, 440O -7, 515L -7, 675F 0, 755O 6, 900G -1, 985G 0" },
    to: { o: "15.6667 15", tx: "165O -1.6, 215L -1.6, 440O 2.8, 515L 2.8, 675F -1, 850G 0", ty: "165O -.3, 215L -.3, 440O 2.5, 515L 2.5, 675F -.3, 755O .8, 890G 0", r: "165O -5, 215L -5, 440O 15, 515L 15, 675F -2, 755O 3, 890G 0" },
    kep: { o: "5 4.6667", up: "bang", r: "100L 0, 280O -30, 575L -30, 665F 2, 800G 0" },
  }, { tron: true }),
  ve: goc.ve,
};
