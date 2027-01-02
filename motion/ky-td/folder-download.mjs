import { spec } from "./_td.mjs";
import goc from "../ky/folder-download.mjs";
import { moc, dua } from "./_vien.mjs";
import { thieuBia, hinhBia, haMieng } from "./_bia.mjs";
const DUR = 980, HAI = thieuBia(12.1253, 12.3901);
const ten = { o: "19.6667 24", ty: "130O -1.1, 155L -1.1, 300F 3.5, 480S 3.3, 570G 3.5, 740G -.5, 870G 0" };
const than = { o: "12 21.3333", ty: "225L 0, 380G 4.1, 510S 3.9, 580O 4.4, 750G -1.4, 890G 0" };
const M = dua(DUR, ten), q = [[16.3333, 19.6667], [19.6667, 23], [23, 19.6667], [19.6667, 16.3333]];
export default {
  y: "Mũi tên nhún lên rồi lao tuột qua đáy, kéo phăng mặt trước thư mục xuống theo, miệng há toang vì lưng bìa còn ở lại trên, lưng sập xuống đuổi kịp, rồi cả thư mục bật lên mang mũi tên về chỗ",
  spec: spec(DUR, {
    than, ten, truoc: { o: "12 21.3333", up: "than" },
    ...haMieng(DUR, "225L 0, 380G 3.8, 410L 3.8, 535F 0, 590O -.3, 690G 0"),
    ...moc(DUR, HAI, than, null, (t) => { const [a, b, c, d] = q.map((p) => M(t, p)); return [[a, b], [b, c], [b, d]]; }, { ho: 3.8, v: 2 }),
  }, { tron: true }),
  ve: hinhBia(goc.ve, HAI, 12.1253),
};
