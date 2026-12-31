import { spec } from "./_td.mjs";
import goc, { phong } from "../ky/chat-bubble-forward.mjs";
export default {
  y: "Mũi tên lùi sâu về sát lưng bong bóng, đẩy nó trượt hẳn về sau, rồi phóng tới kéo cả bong bóng lao theo, đuôi rớt lại, phanh gấp thì đuôi hất vểnh lên cao rồi rơi về",
  spec: spec(960, {
    root: { o: "18.3333 17.6667", r: "410L 0, 545O 10, 585L 10, 730F 0, 825O -1.5, 930G 0" },
    ...phong("180S -4.6, 215L -4.6, 380O 3.1, 480L 3.1, 690G -.7, 850G 0", 11),
    than: { o: "12 3.6667", tx: "100L 0, 205O -2.8, 255L -2.8, 430O 2.8, 470L 2.8, 560G 1.4, 740G 0", k: "255L 0, 345O -12, 465G 2, 600G 0" },
  }),
  ve: goc.ve,
};
