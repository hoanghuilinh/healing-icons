import { spec, net, den } from "./_dung.mjs";
import { gap, netGoc, nenDuo, trangTo, trangDuo, netDen } from "./file.mjs";
const VIEN = "M20.3333 10.3947V8.8853C20.3333 8.532 20.1933 8.192 19.9427 7.9427L14.724 2.724C14.4733 2.4733 14.1347 2.3333 13.7813 2.3333H6.3333C4.86 2.3333 3.6667 3.528 3.6667 5V19C3.6667 20.472 4.86 21.6667 6.3333 21.6667H15.7427", L1 = "M7.6667 9H10.3333", L2 = "M7.6667 13H13.6667", CONG = "M19.6667 14.3333V21M23 17.6667H16.3333";
// Khoảng hở 1,5 quanh dấu cộng đi theo dấu, nên dấu không dính vào trang ở một màu.
// Góc dưới của trang vốn trống: cắt theo trang (GOC) để lúc dấu nhấc đi không sót một vệt mảnh.
const HO = netDen("dau", CONG, 6), GOC = (x) => den("than", `M${x} 18.9333H24V24H${x}z`), DUR = 860;
export default {
  y: "Dấu cộng vặn ngược lấy đà rồi bật to xoay một phần tư vòng, đẩy trang giấy ngả sang bên, góc giấy gập bị hất hé lên rồi khép lại",
  spec: spec(DUR, {
    than: { o: "12 22.6667", r: "230L 0, 420O -5.5, 590G 1.2, 760G 0", tx: "230L 0, 420O -.5333, 590G .1333, 760G 0" },
    ...gap(DUR, "270L 1, 450O .42, 620G 1.08, 760G 1"),
    dau: { o: "19.6667 17.6667", deu: 90, r: "130G -28, 420G 97, 570G 88, 710G 90", s: "130O .85, 250G .95, 400O 1.16, 570G .97, 710G 1", tx: "130G 0, 240G -.2667, 370O -1.3333, 420L -1.3333, 570G -.2, 730G 0", ty: "130G 0, 230O -.9333, 370G .2667, 420L .2667, 570G 0" },
  }, { tron: true }),
  ve: {
    outline: netGoc(1) + net("than", VIEN) + net("than", L1) + net("than", L2) + net("dau", CONG, 2),
    "outline-duo": nenDuo(HO + GOC(16)) + netGoc(1) + net("than", VIEN) + net("than", L1) + net("than", L2) + net("dau", CONG),
    fill: trangTo(HO + GOC(17.2) + netDen("than", L1) + netDen("than", L2)) + net("dau", CONG, 2),
    "fill-duo": trangDuo(HO + GOC(17.2)) + net("than", L1) + net("than", L2) + net("dau", CONG),
  },
};
