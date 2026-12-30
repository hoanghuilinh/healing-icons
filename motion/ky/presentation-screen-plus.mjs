import { spec, net } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { giaBang, veBang } from "./presentation-screen-check.mjs";
const DOC = "M9 5.5V10.5", NGANG = "M6.5 8H11.5", DUR = 880;
// Lúc ở trên không, hai bàn chân xoay cùng tấm bảng.
const BAY = "230L 0, 410O -.82, 450L -.82, 610S 0";
export default {
  y: "Dấu cộng thu lại vặn ngược làm giá bảng khuỵu nhẹ, rồi xoay bật một phần tư vòng tung cả giá nhảy khỏi sàn, hai chân khép lại trên không, đáp xuống nhún một cái rồi đứng yên",
  spec: spec(DUR, {
    ...giaBang(DUR, { xuong: "30L 0, 195G .42, 230L .42, 410O -.56, 450L -.56, 610S .36, 770G 0", goc: "230L 0, 410O 3.2, 450L 3.2, 610S 0", dua: [BAY, BAY] }),
    cong: { o: "9 8", up: "bang", deu: 90, r: "160G -24, 178L -24, 415S 98, 580G 88, 720G 90", s: "160G .9, 178L .9, 385O 1.18, 440L 1.18, 610G .97, 750G 1" },
  }, { tron: true }),
  ve: veBang({ lo: netDen("cong", DOC) + netDen("cong", NGANG) }, (c) => net("cong", DOC, c) + net("cong", NGANG, c)),
};
