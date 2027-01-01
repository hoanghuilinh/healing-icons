import { bocBang, veBang } from "../ky/separate-x.mjs";
const DUR = 1050, B = bocBang(DUR, {
  bang: { b: "133.333S -2.3333, 383.333L -2.3333, 500S 5, 566.667L 5, 716.667S -1.6, 850S .5, 966.667S 0", th: "383.333L 0, 516.667S -17, 566.667L -17, 716.667S 9, 850S -3, 966.667S 0", ph: "166.667L 0, 366.667S 58, 400L 58, 500S -14, 566.667L -14, 716.667S 5, 850S 0", c: "0L 16.6667, 166.667L 16.6667, 366.667S 0" },
  mui: { tx: "133.333S -2.2, 183.333L -2.2, 350S 2, 400L 2.2, 500O 4, 583.333L 4, 733.333S -.3, 866.667S .3, 983.333S 0", r: "166.667L 0, 366.667S 24, 400L 24, 516.667S -20, 566.667L -20, 716.667S 8, 850S -3, 966.667S 0" },
}, 0.4, 0.15);
export default {
  y: "Hai dải áp khít rồi toác từ ngọn cong gập hẳn ra hai phía như vỏ chuối, chân dính cuối cùng tuột phựt thì văng ngược ra ngoài thành hình mái nhà, hất hai mũi bay xa, hai dải đu đưa vài nhịp rồi treo thẳng",
  spec: B.spec, ve: veBang(B.nac),
};
