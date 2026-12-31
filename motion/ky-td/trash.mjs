import { spec, doc, ghi } from "./_td.mjs";
import goc from "../ky/trash.mjs";
const DUR = 1000, TY = "160G 0, 380O -2.1, 440G -2, 600F 0", SY = "160O .77, 300O 1.04, 440G 1, 600L 1, 680O .8, 850G 1.03, 970G 1";
// Nắp luôn nằm trên miệng thùng: miệng cao 16,33 so với đáy.
const ty = doc("ty", TY, DUR), sy = doc("sy", SY, DUR);
export default {
  y: "Thùng nhún xuống rồi bật khỏi mặt đất, nắp hất toang ra, thùng rơi xuống lún lại và nắp sập theo",
  spec: spec(DUR, {
    can: { o: "12 22.6667", ty: TY, sy: SY, sx: "160O 1.1, 300O .96, 440G 1, 600L 1, 680O 1.09, 850G .99, 970G 1" },
    lid: { o: "20.3333 6.3333", ty: ghi((t) => ty(t) + 16.3333 * (1 - sy(t)), DUR), r: "160G -1, 390O 14.5, 470G 13.6, 650F 0, 740O 2, 830F 0" },
  }, { tron: true }),
  ve: goc.ve,
};
