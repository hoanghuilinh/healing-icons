import { spec } from "./_td.mjs";
import goc, { HAI } from "../ky/arrows-expand-diagonal-5.mjs";
import { moHai } from "../ky/arrows-expand-diagonal-4.mjs";
const DUR = 1150;
export default {
  y: "Mũi trên vọt ra ngoài khung kéo thân giãn dài, mũi dưới bị lôi chạy đuổi theo nhanh quá nên dồn thúc vào lưng mũi trên, thân nén ngắn, mũi trên bị thúc nẩy thêm một cái còn mũi dưới dội ngược bay ra ngoài góc của mình, rồi cả hai chùng về",
  spec: spec(DUR, moHai(DUR, HAI, "133.33S -2, 150L -2, 250F 7, 300O 8, 416.67S 6.6, 433.33L 6.6, 500F 7.7, 550O 8.3, 650L 8.3, 860S -.6, 1030S 0", "133.33S -.4, 200L -.4, 333.33S -6, 433.33F -10.6, 466.67L -10.6, 566.67F 6.2, 633.33O 8, 700L 8, 890S -.6, 1040S 0",
    { rieng: [{ cup: "133.33S -5, 150L -5, 250F 9, 400S 0, 433.33L 0, 500S -9, 640S 4, 780S 0" }, { cup: "200L 0, 333.33S -8, 433.33S -8, 483.33S -14, 566.67S 10, 720S -3, 860S 0" }], k: 0.75 }), { tron: true }),
  ve: goc.ve,
};
