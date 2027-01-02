import { spec, doc, ghi } from "./_td.mjs";
import goc from "../ky/download.mjs";
const DUR = 1000;
// Mũi tên vẽ theo hai đầu: "duoi" là đuôi, "mui" là chóp. Chóp chỉ nhấc ít để không quệt hai mép khay, đuôi rướn cao khỏi khung.
// Chóp rơi tới khi còn cách đáy khay 0,7 thì khay mới lún; từ đó mũi tên đè lên khay, đi cùng khay cho tới khi khay bật trả.
const khay = doc("ty", "470L 0, 580O 4.8, 745G -1, 880G .25, 970G 0", DUR);
const mui = doc("ty", "130O .9, 155L .9, 320O -.4, 345L -.4, 470F 1.6, 580L 1.6, 740G 0", DUR), duoi = doc("ty", "130O 1.6, 155L 1.6, 320O -3.8, 340L -3.8, 470F .9, 590O 2.2, 750G -.3, 880G 0", DUR);
export default {
  y: "Mũi tên nhún rồi rướn đuôi vọt cao khỏi khung, dộng mạnh xuống đè cả khay lún hẳn qua mép dưới, khay bật trả nâng mũi tên lên rồi cùng yên",
  spec: spec(DUR, {
    arrow: { o: "12 1.6667", ty: ghi((t) => khay(t) + duoi(t), DUR), sy: ghi((t) => (15 + mui(t) - duoi(t)) / 15, DUR) },
    base: { o: "12 22", ty: ghi(khay, DUR), sy: "470L 1, 580O .92, 740G 1.03, 880G 1", sx: "470L 1, 580O 1.04, 740G .99, 880G 1" },
  }),
  ve: goc.ve,
};
