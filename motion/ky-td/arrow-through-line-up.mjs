import { spec } from "./_td.mjs";
import goc, { HINH, vaiKeo } from "../ky/arrow-through-line-up.mjs";
import { tenManh } from "../ky/arrow-down-to-line.mjs";
const DUR = 1200;
export default {
  y: "Mũi tên rơi xuống lún sâu vào tấm vải như lưới đỡ, được hất phóng vọt ra khỏi khung lôi vải phồng cao thành vòm, vải căng hết cỡ không tuột mà giật mũi tên ngược trở lại, cả hai dập dềnh trên vải rồi phẳng lặng",
  spec: spec(DUR, {
    ...tenManh(DUR, HINH, {
      mui: "220S -3.6, 255L -3.6, 360F 3, 420O 5.4, 500L 5.4, 655S -3.4, 790S 1.4, 920S -.6, 1060S 0", duoi: "220S -3, 265L -3, 380F 2, 460O 4.6, 510L 4.6, 670S -2.6, 800S 1.2, 930S -.5, 1070S 0", cup: "60L 0, 200S -10, 255L -10, 350F 6, 440O 4, 500L 4, 655S -6, 790S 3, 950S 0",
    }),
    ...vaiKeo(DUR, { vong: "75L 0, 222S -2.8, 288L -2.8, 458S 3.8, 485L 3.8, 665S -2.4, 800S 1.2, 930S -.5, 1060S 0", num: "75L 0, 222S -.4, 292L -.4, 458S 1.4, 485L 1.4, 665S -.6, 800S .6, 930S -.3, 1060S 0" }),
  }, { tron: true }),
  ve: goc.ve,
};
