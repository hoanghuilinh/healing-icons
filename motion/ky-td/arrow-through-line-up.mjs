import { spec } from "./_td.mjs";
import goc, { HINH, vaiKeo } from "../ky/arrow-through-line-up.mjs";
import { tenManh } from "../ky/arrow-down-to-line.mjs";
const DUR = 1200;
export default {
  y: "Mũi tên rơi xuống lún sâu vào tấm vải như lưới đỡ, được hất phóng vọt ra khỏi khung lôi vải dựng cao, vải căng hết cỡ không tuột mà giật mũi tên ngược trở lại, cả hai dập dềnh trên vải rồi phẳng lặng",
  spec: spec(DUR, {
    ...tenManh(DUR, HINH, {
      mui: "220S -4.3, 255L -4.3, 360F 3, 420O 5.4, 500L 5.4, 655S -3.4, 790S 1.4, 920S -.6, 1060S 0", duoi: "220S -3, 265L -3, 380F 2, 460O 4.6, 510L 4.6, 670S -2.6, 800S 1.2, 930S -.5, 1070S 0", cup: "60L 0, 200S -10, 255L -10, 350F 6, 440O 4, 500L 4, 655S -6, 790S 3, 950S 0",
    }),
    ...vaiKeo(DUR, { vong: "75L 0, 222S -3.4, 288L -3.4, 458S 3.2, 505L 3.2, 665S -2.4, 800S 1.2, 930S -.5, 1060S 0", num: "75L 0, 222S -1.3, 292L -1.3, 458S 4.4, 505L 4.4, 665S -.6, 800S .6, 930S -.3, 1060S 0" }),
  }, { tron: true }),
  ve: goc.ve,
};
