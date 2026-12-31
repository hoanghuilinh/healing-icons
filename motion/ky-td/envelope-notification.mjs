import { spec } from "./_td.mjs";
import goc, { roiNay } from "../ky/envelope-notification.mjs";
const DUR = 1000;
export default {
  y: "Góc thư nhún xuống hất chấm báo văng vòng ra ngoài lên cao, chấm rơi phịch lại góc làm cả lá thư chúi hẳn sang phải như bập bênh, chấm nảy hai lần nhỏ dần, mỗi lần chạm góc thư lại lún theo rồi yên",
  spec: spec(DUR, roiNay(DUR, {
    than: { o: "9 20.6667", r: "110S 4, 225O -7, 440L -6, 520O 10, 640S -3.5, 710L -3, 768O 5, 850S -1.2, 875L -1, 915O 1.4, 990S 0" },
    nap: "445L 0, 550O -1.9, 670G .1, 720L 0, 795O -1.1, 915G 0",
    nhay: [[135, 440, 11, 3.8], [520, 710, 3.6, 0.8], [768, 875, 1.1, 0]],
    det: "110S .88, 160O 1.08, 280S 1, 430L 1.08, 480O .82, 540G 1.04, 705L 1.03, 740O .9, 795G 1, 878L 1, 910O .95, 980G 1",
    hep: [5, 12], khe: 1.45,
  }), { tron: true }),
  ve: goc.ve,
};
