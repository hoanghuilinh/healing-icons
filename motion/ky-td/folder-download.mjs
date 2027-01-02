import { spec } from "./_td.mjs";
import goc from "../ky/folder-download.mjs";
import { moc, dua } from "./_vien.mjs";
import { thieuBia, hinhBia, haMieng } from "./_bia.mjs";
const DUR = 980, HAI = thieuBia(12.1253, 12.3901);
const ten = { o: "19.6667 24", ty: "130S -1.1, 150L -1.1, 300F 3.5, 420S 3.1, 500G 3.5, 680G -.5, 830G 0" };
const than = { o: "12 21.3333", ty: "225L 0, 380G 4.1, 440S 4, 510O 4.4, 690G -1.4, 850G 0" };
const M = dua(DUR, ten), q = [[16.3333, 19.6667], [19.6667, 23], [23, 19.6667], [19.6667, 16.3333]];
export default {
  y: "Mũi tên nhún lên rồi lao tuột qua đáy, kéo phăng mặt trước thư mục xuống theo, miệng há toang vì lưng bìa còn ở lại trên, lưng sập xuống đuổi kịp, rồi cả thư mục bật lên mang mũi tên về chỗ",
  spec: spec(DUR, {
    than, ten, truoc: { o: "12 21.3333", up: "than" },
    ...haMieng(DUR, "225L 0, 365G 3.8, 470F 0, 530O -.3, 640G 0"),
    ...moc(DUR, HAI, than, null, (t) => { const [a, b, c, d] = q.map((p) => M(t, p)); return [[a, b], [b, c], [b, d]]; }, { ho: 3.8, v: 2 }),
  }, { tron: true }),
  ve: hinhBia(goc.ve, HAI, 12.1253),
};
