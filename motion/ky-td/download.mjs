import { spec, doc, ghi } from "./_td.mjs";
import goc from "../ky/download.mjs";
const DUR = 1000;
// Mũi tên vẽ theo hai đầu: "duoi" là đuôi, "mui" là chóp. Chóp chỉ nhấc ít để không quệt hai mép khay, đuôi rướn cao khỏi khung.
// Chóp rơi tới khi còn cách đáy khay 0,7 rồi khay mới lún, trễ 20 ms; từ đó mũi tên đè lên khay, đi cùng khay cho tới khi khay bật trả.
const khay = doc("ty", "490L 0, 600O 3.4, 755G -.7, 885G .2, 970G 0", DUR);
const mui = doc("ty", "130S .6, 155L .6, 320O -.8, 345L -.8, 470F 1.6, 600L 1.6, 755G 0", DUR), duoi = doc("ty", "130S 1.2, 155L 1.2, 320O -3.2, 345L -3.2, 470F 1, 600O 2, 760G -.3, 885G 0", DUR);
export default {
  y: "Mũi tên nhún rồi nhấc mình, đuôi vọt cao khỏi khung, dộng mạnh xuống đáy khay, khay bị đè lún qua mép dưới, khay bật trả nâng mũi tên lên rồi cùng yên",
  spec: spec(DUR, {
    arrow: { o: "12 1.6667", ty: ghi((t) => khay(t) + duoi(t), DUR), sy: ghi((t) => (15 + mui(t) - duoi(t)) / 15, DUR) },
    base: { o: "12 22", ty: ghi(khay, DUR), sy: "490L 1, 600O .93, 755G 1.02, 880G 1", sx: "490L 1, 600O 1.03, 755G .99, 880G 1" },
  }),
  ve: goc.ve,
};
