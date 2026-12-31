import { spec, net } from "./_dung.mjs";
import { khungBon, veBon } from "./square-dashed-download.mjs";
const T = 185;
export default {
  y: "Dấu cộng thu lại vặn ngược, bật to xoay một phần tư vòng đẩy bốn góc khung nở ra bốn phía, dấu về cỡ cũ thì khung ôm lại",
  spec: spec(860, {
    dau: { o: "12 12", deu: 90, r: `155G -28, ${T}L -28, ${T + 210}S 95, 600G 89, 740G 90`, s: `155G .82, ${T}L .82, ${T + 110}F 1.05, ${T + 210}O 1.2, ${T + 245}L 1.2, 610G .97, 750G 1` },
    ...khungBon([[T + 50, "L", 0, 0, 0, 0], [T + 250, "S", -1.8667, -1.8667, 1.8667, 1.8667], [T + 280, "L", -1.8667, -1.8667, 1.8667, 1.8667], [635, "G", 0.32, 0.32, -0.32, -0.32], [775, "G", 0, 0, 0, 0]]),
  }, { tron: true }),
  ve: veBon((c) => net("dau", "M12 7.6667V16.3333M16.3333 12H7.6667", c)),
};
