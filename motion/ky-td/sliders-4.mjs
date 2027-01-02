import { tuyen } from "../ky/arrows-opposite-direction-x.mjs";
import { lanBi, VE } from "../ky/sliders-4.mjs";
// Cả khay lộn đúng nửa vòng: hình đối xứng qua tâm nên đáp xuống vẫn là nó, bi ở máng trên thành bi ở máng dưới.
const TACH = (k) => tuyen("7L 0, 15S 1.3, 42L 1.3, 52S 0", k);
export default {
  y: "Lộn khay: cả khay ba máng nhún nghiêng lấy đà, nhảy lên lộn một mạch nửa vòng, bi đổ dồn xuống đầu thấp, ba máng toè ra vì văng, đáp quá đà chúc ngược lại nên bi lăn về đường chéo cũ rồi khay đung đưa nằm yên",
  spec: lanBi(1000, {
    t: { bi: "10L 0, 24S 13.36, 30L 13.36, 45F -.03, 47L -.03, 48S 0", tx2: "45L 0, 47O -.45, 52S 0", sx: "45L 1, 47O .86, 52S 1", mang: { ty: TACH(-1) } },
    g: { bi: "3L 0, 7S -1.5, 21S 6.69, 27L 6.69, 42S -1.6, 52S 0", mang: {} },
    d: { bi: "3L 0, 8S -2.6, 19F .02, 31L .02, 40S -3.4, 50S 0, 60L 0", mang: { ty: TACH(1) } },
  }, { o: "12 12", deu: "180", r: "6S -13, 8L -13, 33S 197, 37L 197, 47S 177, 56S 180", ty: "6S .8, 8L .8, 20S -2.6, 32S .5, 40S 0" }),
  ve: VE,
};
