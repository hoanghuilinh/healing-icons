import { spec, net, den } from "./_dung.mjs";
import { gap, netGoc, nenDuo, trangTo, trangDuo, netDen } from "./file.mjs";
const VIEN = "M15.25 11.0298V6.664C15.25 6.399 15.145 6.144 14.957 5.957L11.043 2.043C10.855 1.855 10.601 1.75 10.336 1.75H4.75C3.645 1.75 2.75 2.646 2.75 3.75V14.25C2.75 15.354 3.645 16.25 4.75 16.25H10.4333", L1 = "M5.75 6.75H7.75", L2 = "M5.75 9.75H10.25";
const X1 = "M13.25 13.25L17.25 17.25", X2 = "M17.25 13.25L13.25 17.25", cheo = (c) => net("x1", X1, c) + net("x2", X2, c);
// Khoảng hở 1,5: góc khuyết đi theo trang (nhỏ hơn 0,15) để lúc nét rút ngắn góc trang không mọc lại, phần còn lại đi theo từng nét.
const HO = netDen("x1", X1, 4.5) + netDen("x2", X2, 4.5) + netDen("than", X1, 4.2) + netDen("than", X2, 4.2), DUR = 900, A = 285, B = 485;
// Dấu sát góc 18 nên lúc động giữ lùi vào 0,11, quá đà thì dội ngược vào trong.
export default {
  y: "Nét chéo thứ nhất nhấc lên rồi chém xuống góc trang, nét thứ hai rút lại rồi chém chéo qua, trang giấy giật nhẹ rồi ngả mạnh, góc giấy gập hé lên",
  spec: spec(DUR, {
    x1: { o: "15.25 15.25", d: `140O .48, 180L .48, ${A}F 0`, tx: `140O -1.9, 180L -1.9, ${A}F -.15, 350O -.5, 450G -.15, ${DUR - 1.4}L -.15, ${DUR - 0.7}L 0`, ty: `140O -1.9, 180L -1.9, ${A}F -.15, 350O -.5, 450G -.15, ${DUR - 1.4}L -.15, ${DUR - 0.7}L 0` },
    x2: { o: "15.25 15.25", d: `${A + 10}L 0, 375O .7, 395L .7, ${B}F 0`, tx: `2L -.15, ${B}L -.15, 565O -.5, 700G -.15, ${DUR - 1.4}L -.15, ${DUR - 0.7}L 0`, ty: `2L -.15, ${B}L -.15, 565O -.3, 700G -.15, ${DUR - 1.4}L -.15, ${DUR - 0.7}L 0` },
    than: { o: "9 17", r: `${A}L 0, 365O 2.4, 480G 1.4, 585O -5.5, 735G 1, 860G 0`, tx: `${B}L 0, 565O -.3, 715G 0` },
    ...gap(DUR, `${A + 5}L 1, 375O .75, 480G .9, 595O .44, 745G 1.07, 860G 1`),
    chu2: { o: "5.75 9.75", up: "than", d: `140O .52, 180L .52, ${A}F 0` },
  }, { tron: true }),
  ve: {
    outline: netGoc(1) + net("than", VIEN) + net("than", L1) + net("chu2", L2) + cheo(2),
    "outline-duo": nenDuo(HO + den("than", "M14.5 11.7H16V13H14.5z")) + netGoc(1) + net("than", VIEN) + net("than", L1) + net("chu2", L2) + cheo(1),
    fill: trangTo(HO + netDen("than", L1) + netDen("chu2", L2)) + cheo(2),
    "fill-duo": trangDuo(HO) + net("than", L1) + net("chu2", L2) + cheo(1),
  },
};
