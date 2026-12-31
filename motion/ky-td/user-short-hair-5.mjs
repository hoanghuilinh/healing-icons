import { spec } from "./_td.mjs";
import goc, { chom, moc } from "../ky/user-short-hair-5.mjs";
export default {
  y: "Chỏm tóc vểnh bị vít cong hẳn xuống che mắt, kéo cả đầu nghiêng theo, vừa buông ra thì quất ngược dựng đứng rồi rung bần bật như cây thước bị búng, đầu bật trả lắc theo từng nhịp, rung nhỏ dần rồi yên",
  spec: spec(1000, {
    dau: { o: "12 14.6667", r: "200G 12, 245L 12, 390G -11, 515G 6, 625G -4, 735G 1.5, 880G 0", ty: "200G .6, 245L .6, 390G -1, 515G .1, 625G -.3, 735G 0" },
    ...chom(1000, moc([[0, 0], [200, 62], [245, 62], [405, -58], [525, 36], [630, -23], [725, 12], [810, -6], [890, 0]])),
    vai: { o: "12 22.3333", sy: "200G .88, 245L .88, 390G 1.12, 515G .96, 625G 1.04, 735G 1" },
  }, { tron: true }),
  ve: goc.ve,
};
