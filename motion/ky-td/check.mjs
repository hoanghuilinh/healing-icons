import { spec } from "./_td.mjs";
import goc from "../ky/check.mjs";
// Cả dấu tự đi một đường hình dấu tích: lùi lên, trượt xuống đáy, vút lên. Thân nghiêng theo dốc đang trượt.
export default {
  y: "Như trượt ván trong lòng máng: dấu tích lùi lên bờ trái, lao xuống đáy, khuỷu ghì nhún rồi vút chéo lên vượt hẳn mép trên khung, chới với trên cao, rồi tuột về đáy và khớp chỗ",
  spec: spec(1040, {
    root: { o: "9 19", tx: "150S -1.3, 255S .2, 470S 5, 570S 5.2, 810S -.3, 960S 0", ty: "150S -1.3, 255F 1.1, 300S 1, 480S -4.5, 570S -4.6, 790F 1, 920S 0", r: "150S 7, 255S 3, 450S -14, 570S -11, 790S 3, 940S 0" },
    dai: { o: "9 19", r: "150S -2, 270S 6, 460S -5, 600S 1, 800S 5, 920S -1.5, 1020S 0" },
  }),
  ve: goc.ve,
};
