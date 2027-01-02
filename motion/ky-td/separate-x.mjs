import { bocBang, veBang } from "../ky/separate-x.mjs";
const DUR = 1050, B = bocBang(DUR, {
  bang: { b: "133.333S -2.3333, 383.333L -2.3333, 500S 4.6, 566.667L 4.6, 716.667S -.7, 850S .3, 966.667S 0", th: "383.333L 0, 516.667S -8, 566.667L -8, 716.667S 3.5, 850S -1.2, 966.667S 0", ph: "166.667L 0, 366.667S 58, 400L 58, 500S -12, 566.667L -12, 716.667S 4, 850S 0", c: "0L 16.6667, 166.667L 16.6667, 366.667S 0" },
  mui: { tx: "133.333S -2.2, 183.333L -2.2, 350S 2, 400L 2.2, 500O 4, 583.333L 4, 733.333S -.3, 866.667S .3, 983.333S 0", r: "166.667L 0, 366.667S 24, 400L 24, 516.667S -20, 566.667L -20, 716.667S 8, 850S -3, 966.667S 0" },
}, 0.4, 0.15);
export default {
  y: "Hai dải áp khít rồi toác từ ngọn cong gập hẳn ra hai phía như vỏ chuối, chân dính cuối cùng tuột phựt thì hai dải văng rời hẳn nhau, chân hất ra ngoài, hất hai mũi bay xa, hai dải đu đưa vài nhịp rồi treo thẳng",
  spec: B.spec, ve: veBang(B.nac),
};
