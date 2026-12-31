import { spec } from "./_td.mjs";
import goc, { beDay } from "../ky/paperclip-2.mjs";
const DUR = 1000;
export default {
  y: "Dây thép tuột ra còn cái móc trong, rồi phóng ra lại từ trong ra ngoài: vòng trên choãi rộng bẻ ập vào, đuôi dây văng hẳn ra ngoài rồi quật khép lại, cả chiếc kẹp bật khỏi chỗ vì sức nẩy, rơi về và yên",
  spec: spec(DUR, beDay(DUR, {
    day: "200S -.9, 215L -.9, 500S 0", choai: ["200S 17, 285L 17, 420F -4, 560G 0", "200S 28, 450L 28, 590F -3, 720G 1, 860G 0"],
    root: { r: "200S -12, 440G -8, 590F 13, 760G -3, 930G 0", tx: "200S -.6, 450G 0, 610O 1.6, 790G -.2, 930G 0", ty: "200S 1, 470G .4, 640O -3.3, 800F .4, 930G 0" },
  }), { tron: true }),
  ve: goc.ve,
};
