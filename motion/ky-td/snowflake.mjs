import { spec } from "./_td.mjs";
import goc from "../ky/snowflake.mjs";
export default {
  y: "Bông tuyết chùng xuống rồi bị gió thổi bốc lên ngoài góc trên phải, vừa bay vừa xoay, rồi chao một đường cong dài chéo xuống góc dưới trái, lượn lên đậu lại giữa khung sau đúng nửa vòng xoay",
  spec: spec(1060, {
    // Nan đứng mang màu 2 nên phải xoay đúng 180 độ hình mới trùng lại cả màu.
    root: { o: "12 12", deu: 180, r: "130S -12, 400S 96, 700S 196, 900S 176, 1040S 180", tx: "130S -1, 390S 4.4, 690S -3.9, 930S .3, 1040S 0", ty: "130S 1, 370S -4.4, 450S -4, 700S 3.4, 930S -.3, 1040S 0" },
  }),
  ve: goc.ve,
};
