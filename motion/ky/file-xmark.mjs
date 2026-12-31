import { spec, net, den } from "./_dung.mjs";
import { gap, netGoc, nenDuo, trangTo, trangDuo, netDen } from "./file.mjs";
const VIEN = "M20.3333 14.7064V8.8853C20.3333 8.532 20.1933 8.192 19.9427 7.9427L14.724 2.724C14.4733 2.4733 14.1347 2.3333 13.7813 2.3333H6.3333C4.86 2.3333 3.6667 3.528 3.6667 5V19C3.6667 20.472 4.86 21.6667 6.3333 21.6667H13.9111", L1 = "M7.6667 9H10.3333", L2 = "M7.6667 13H13.6667";
const X1 = "M17.6667 17.6667L23 23", X2 = "M23 17.6667L17.6667 23", cheo = (c) => net("x1", X1, c) + net("x2", X2, c);
// Khoảng hở 1,5: góc khuyết đi theo trang (nhỏ hơn 0,15) để lúc nét rút ngắn góc trang không mọc lại, phần còn lại đi theo từng nét.
const HO = netDen("x1", X1, 6) + netDen("x2", X2, 6) + netDen("than", X1, 5.6) + netDen("than", X2, 5.6), DUR = 900, A = 285, B = 485;
// Dấu sát góc 18 nên lúc động giữ lùi vào 0,11, quá đà thì dội ngược vào trong.
export default {
  y: "Nét chéo thứ nhất nhấc lên rồi chém xuống góc trang, nét thứ hai rút lại rồi chém chéo qua, trang giấy giật nhẹ rồi ngả mạnh, góc giấy gập hé lên",
  spec: spec(DUR, {
    x1: { o: "20.3333 20.3333", d: `140O .48, 180L .48, ${A}F 0`, tx: `140O -2.5333, 180L -2.5333, ${A}F -.2, 350O -.6667, 450G -.2, ${DUR - 1.4}L -.2, ${DUR - 0.7}L 0`, ty: `140O -2.5333, 180L -2.5333, ${A}F -.2, 350O -.6667, 450G -.2, ${DUR - 1.4}L -.2, ${DUR - 0.7}L 0` },
    x2: { o: "20.3333 20.3333", d: `${A + 10}L 0, 375O .7, 395L .7, ${B}F 0`, tx: `2L -.2, ${B}L -.2, 565O -.6667, 700G -.2, ${DUR - 1.4}L -.2, ${DUR - 0.7}L 0`, ty: `2L -.2, ${B}L -.2, 565O -.4, 700G -.2, ${DUR - 1.4}L -.2, ${DUR - 0.7}L 0` },
    than: { o: "12 22.6667", r: `${A}L 0, 365O 2.4, 480G 1.4, 585O -5.5, 735G 1, 860G 0`, tx: `${B}L 0, 565O -.4, 715G 0` },
    ...gap(DUR, `${A + 5}L 1, 375O .75, 480G .9, 595O .44, 745G 1.07, 860G 1`),
    chu2: { o: "7.6667 13", up: "than", d: `140O .52, 180L .52, ${A}F 0` },
  }, { tron: true }),
  ve: {
    outline: netGoc(1) + net("than", VIEN) + net("than", L1) + net("chu2", L2) + cheo(2),
    "outline-duo": nenDuo(HO + den("than", "M19.3333 15.6H21.3333V17.3333H19.3333z")) + netGoc(1) + net("than", VIEN) + net("than", L1) + net("chu2", L2) + cheo(1),
    fill: trangTo(HO + netDen("than", L1) + netDen("chu2", L2)) + cheo(2),
    "fill-duo": trangDuo(HO) + net("than", L1) + net("chu2", L2) + cheo(1),
  },
};
