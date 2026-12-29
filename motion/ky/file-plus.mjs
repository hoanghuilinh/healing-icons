import { spec, net, den } from "./_dung.mjs";
import { gap, netGoc, nenDuo, trangTo, trangDuo, netDen } from "./file.mjs";
const VIEN = "M15.25 7.796V6.664C15.25 6.399 15.145 6.144 14.957 5.957L11.043 2.043C10.855 1.855 10.601 1.75 10.336 1.75H4.75C3.645 1.75 2.75 2.646 2.75 3.75V14.25C2.75 15.354 3.645 16.25 4.75 16.25H11.807", L1 = "M5.75 6.75H7.75", L2 = "M5.75 9.75H10.25", CONG = "M14.75 10.75V15.75M17.25 13.25H12.25";
// Khoảng hở 1,5 quanh dấu cộng đi theo dấu, nên dấu không dính vào trang ở một màu.
// Góc dưới của trang vốn trống: cắt theo trang (GOC) để lúc dấu nhấc đi không sót một vệt mảnh.
const HO = netDen("dau", CONG, 4.5), GOC = (x) => den("than", `M${x} 14.2H18V18H${x}z`), DUR = 860;
export default {
  y: "Dấu cộng vặn ngược lấy đà rồi bật to xoay một phần tư vòng, đẩy trang giấy ngả sang bên, góc giấy gập bị hất hé lên rồi khép lại",
  spec: spec(DUR, {
    than: { o: "9 17", r: "230L 0, 420O -5.5, 590G 1.2, 760G 0", tx: "230L 0, 420O -.4, 590G .1, 760G 0" },
    ...gap(DUR, "270L 1, 450O .42, 620G 1.08, 760G 1"),
    dau: { o: "14.75 13.25", deu: 90, r: "130G -28, 420G 97, 570G 88, 710G 90", s: "130O .85, 250G .95, 400O 1.16, 570G .97, 710G 1", tx: "130G 0, 240G -.2, 370O -1, 420L -1, 570G -.15, 730G 0", ty: "130G 0, 230O -.7, 370G .2, 420L .2, 570G 0" },
  }, { tron: true }),
  ve: {
    outline: netGoc(1) + net("than", VIEN) + net("than", L1) + net("than", L2) + net("dau", CONG, 2),
    "outline-duo": nenDuo(HO + GOC(12)) + netGoc(1) + net("than", VIEN) + net("than", L1) + net("than", L2) + net("dau", CONG),
    fill: trangTo(HO + GOC(12.9) + netDen("than", L1) + netDen("than", L2)) + net("dau", CONG, 2),
    "fill-duo": trangDuo(HO + GOC(12.9)) + net("than", L1) + net("than", L2) + net("dau", CONG),
  },
};
