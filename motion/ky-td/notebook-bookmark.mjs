import { spec } from "./_td.mjs";
import goc, { boVo } from "../ky/notebook-bookmark.mjs";
const DUR = 960;
export default {
  y: "Dải đánh dấu rụt lên rồi bị kéo tuột xuống gần tới đáy, cả cuốn sổ trĩu nghiêng theo tay kéo và bìa bị giật hé rộng quanh gáy, buông ra thì dải co phắt lên, bìa sập lại hất cuốn sổ bật lên rồi về chỗ",
  spec: spec(DUR, {
    root: { o: "6 22.6667", r: "150O -2, 215L -2, 420O 6.5, 495L 6.5, 660G -5, 830G 0", ty: "215L 0, 420O 1.2, 495L 1.2, 660G -2.6, 820G 0" },
    ...boVo(DUR, { he: "235L 0, 410O 1, 495L 1, 625F 0", cao: 2.2, hep: 0.8, the: { ty: "150O -3, 200L -3, 360S 8.4, 440O 9.6, 490L 9.6, 640G -2.4, 810G 0", k: "200L 0, 360S -4, 490G 5, 650G -8, 770G 4, 880G 0" } }),
  }, { tron: true }),
  ve: goc.ve,
};
