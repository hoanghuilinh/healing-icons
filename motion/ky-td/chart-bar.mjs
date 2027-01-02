import { spec } from "./_td.mjs";
import goc from "../ky/chart-bar.mjs";
export default {
  y: "Cột thấp thụp xuống rồi vọt lên vượt mặt cột cao, cột cao thụp lấy đà rồi phóng qua nóc khung giật cả trục nhấc khỏi đất, rồi cả biểu đồ rơi xuống dằn một cái",
  spec: spec(1000, {
    root: { o: "12 19.6667", ty: "395L 0, 510O -2.2, 530G -2.1, 720F .8, 830O -.3, 950G 0" },
    thap: { o: "9.6667 15.6667", ty: "130S 2.4, 320G -7.2, 390G -6.8, 560G .6, 730S 1.6, 850G -.4, 960G 0" },
    cao: { o: "16.3333 15.6667", ty: "140L 0, 270S 2.4, 470G -5.6, 510G -5.4, 735G 1.8, 850G -.5, 960G 0" },
    truc: { o: "12 19.6667", ty: "130S .5, 320G 0" },
  }),
  ve: goc.ve,
};
