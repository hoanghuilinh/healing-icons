import { spec } from "./_td.mjs";
import goc from "../ky/circle-plus.mjs";
// Dấu cộng là cánh quạt, vòng là thân máy: dấu quay trước, nhích lên trong lòng vòng rồi mới nhấc được vòng theo.
export default {
  y: "Như trực thăng cất cánh: dấu cộng vặn ngược lấy đà làm vòng lún xuống, quay vụt một phần tư vòng như cánh quạt, bốc cả vòng vọt lên qua nóc khung, hãm dần rồi lắc lư hạ xuống êm",
  spec: spec(1080, {
    root: { o: "12 22.6667", ty: "190S .5, 255L .6, 480S -4.1, 590S -4.3, 900S .25, 1040S 0", tx: "480L 0, 690S .9, 900S -.25, 1040S 0", sy: "190S .965, 265L .96, 420S 1.05, 600S 1, 880L 1, 950S .97, 1060S 1", sx: "190S 1.015, 265L 1.015, 420S .97, 600S 1, 880L 1, 950S 1.015, 1060S 1" },
    cong: { o: "12 12", deu: 90, r: "190S -19, 220S -19, 430S 99, 640S 86, 860S 91.5, 1040S 90", s: "190S .88, 220S .88, 420S 1.16, 600S 1.05, 900S 1", ty: "220L 0, 370S -1.2, 560S -.5, 720S 0, 900S .5, 1040S 0" },
  }),
  ve: goc.ve,
};
