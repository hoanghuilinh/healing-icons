import { spec } from "./_td.mjs";
import goc, { HINH } from "../ky/arrow-up-right.mjs";
import { tenManh } from "../ky/arrow-down-to-line.mjs";
const DUR = 1100;
export default {
  y: "Mũi tên lùi sâu về góc dưới trái rồi vọt tuốt ra ngoài góc trên phải, đuôi bật theo sau, tới hết sợi dây thì khựng, dây giật về hai nhịp: nhịp đầu thân oằn như cá mắc câu, nhịp sau kéo tuột về quá chỗ rồi thả",
  spec: spec(DUR, {
    ...tenManh(DUR, HINH, {
      mui: "160S -4, 180L -4, 310F 9, 365O 9.6, 430L 9.6, 530S 5.4, 600L 5.4, 750F -1.8, 800O -2.1, 1050S 0", duoi: "160S -2.6, 205L -2.4, 365F 8.6, 400O 9.1, 420L 9, 500F 3, 540O 2.4, 590L 2.6, 700F -4, 745O -4.5, 920S .5, 1070S 0",
      cup: "160S -5, 180L -5, 290F 9, 365S 9, 430O -6, 480S 6, 590S 0, 690S 9, 900S 0",
      uon: "416.667L 0, 500S 34, 600S -24, 700S 10, 800S 0", nghieng: "416.667L 0, 500S -9, 600S 7, 716.667S -2, 850S 0",
    }, 9),
  }, { tron: true }),
  ve: goc.ve,
};
