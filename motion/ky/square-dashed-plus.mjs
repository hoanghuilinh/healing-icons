import { spec, net } from "./_dung.mjs";
import { khungBon, veBon } from "./square-dashed-download.mjs";
const T = 185;
export default {
  y: "Dấu cộng thu lại vặn ngược, bật to xoay một phần tư vòng đẩy bốn góc khung nở ra bốn phía, dấu về cỡ cũ thì khung ôm lại",
  spec: spec(860, {
    dau: { o: "9 9", deu: 90, r: `155G -28, ${T}L -28, ${T + 210}S 95, 600G 89, 740G 90`, s: `155G .82, ${T}L .82, ${T + 110}F 1.05, ${T + 210}O 1.2, ${T + 245}L 1.2, 610G .97, 750G 1` },
    ...khungBon([[T + 50, "L", 0, 0, 0, 0], [T + 250, "S", -1.4, -1.4, 1.4, 1.4], [T + 280, "L", -1.4, -1.4, 1.4, 1.4], [635, "G", 0.24, 0.24, -0.24, -0.24], [775, "G", 0, 0, 0, 0]]),
  }, { tron: true }),
  ve: veBon((c) => net("dau", "M9 5.75V12.25M12.25 9H5.75", c)),
};
