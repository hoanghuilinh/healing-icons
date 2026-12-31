import { spec } from "./_td.mjs";
import goc, { moc } from "../ky/sun-cloud.mjs";
const DUR = 960;
export default {
  y: "Mặt trời lặn thấp xuống sau lưng mây, năm tia nắng xếp lại như cánh quạt, rồi mặt trời vọt hẳn lên cao, tia nắng xoè ra lần lượt từ trái sang phải và phóng dài, mây bị đẩy lún xuống rồi phồng lại",
  spec: spec(DUR, moc(DUR, {
    mt: { ty: "175O 1.7, 205L 1.7, 470O -2.1, 540L -2.1, 740G .2, 880G 0", s: "205L 1, 470O 1.1, 540L 1.1, 740G .985, 880G 1" },
    may: { ty: "175O -.3, 205L -.3, 450O 1.2, 530L 1.2, 740G -.3, 880G 0", sy: "175O 1.02, 205L 1.02, 450O .9, 530L .9, 740G 1.03, 880G 1", sx: "175O .98, 205L .98, 450O 1.05, 530L 1.05, 740G .99, 880G 1" },
    gap: 28, day: 175, xoe: [220, 50], vuon: () => 1.5, ve: 800,
  }), { tron: true }),
  ve: goc.ve,
};
