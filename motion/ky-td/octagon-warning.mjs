import { doc, ghi } from "./_td.mjs";
import { chenBanh } from "../ky/octagon-warning.mjs";
const D = 1040, R = "150S -16, 185L -16, 270S 8, 370L 66, 480L 135, 530O 146, 700S 86, 840S 92, 960S 90", X = "150S -1.7, 185L -1.7, 480S 3.6, 540O 4.5, 720S -.7, 880S 0";
const y = doc("ty", "185L 0, 290O -1.9, 345L -1.9, 480F 0, 540L 0, 620O -.9, 720F .3, 850S 0", D), cung = (k) => ghi((t) => y(t) + doc("ty", k, D)(t), D);
export default {
  y: "Chèn bánh: biển tám cạnh là bánh xe, lùi lại lấy đà rồi nẩy lên lăn vù sang phải ra hẳn ngoài khung, dấu than nhảy lên rồi giáng xuống lòng vành phanh khựng lại, bánh chồm tới, chân dấu than bị lôi lệch, rồi bánh lăn lùi một cạnh về chỗ",
  ...chenBanh(D, {
    banh: { r: R, tx: X, ty: ghi(y, D) },
    than: { tx: X, ty: cung("150S .3, 185L .3, 370O -1.4, 400L -1.4, 480F 1.25, 515O 1.75, 680S .2, 850S 0"), r: "475L 0, 545O 12, 720S -6, 880S 0" },
    cham: { tx: X, ty: cung("150S .2, 185L .2, 370O -1.6, 400L -1.6, 480F 1.25, 520L 1.25, 680S -.3, 850S 0"), r: "475L 0, 545O 12, 720S -6, 880S 0" },
  }),
};
