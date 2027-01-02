import { spec, doc, ghi } from "./_td.mjs";
import goc from "../ky/magnifier.mjs";
const DUR = 1080, RAD = Math.PI / 180;
// Cả kính lia một vòng tròn quanh chỗ cũ: bán kính nở ra rồi thu về, góc quay chạy từ dưới phải qua trái, lên đỉnh, sang phải rồi về. Cán ngả trễ theo hướng đi.
const bk = doc("t", "90S .9, 280S 4.25, 430L 4.25, 575S 0", DUR), gocq = doc("r", "80L 45, 560S 425", DUR);
// Xong vòng thì cả kính phóng chéo lên góc trái trong lúc mặt kính nở.
const lao = doc("t", "540S .5, 680O -1.9, 800G -1.8, 1010G 0", DUR);
const lia = (f) => ghi((t) => bk(t) * f(gocq(t) * RAD) + lao(t), DUR);
export default {
  y: "Kính lúp giữ nguyên cỡ lia một vòng rộng ra hẳn ngoài khung để tìm, cán ngả trễ theo đường lia, rồi dừng phắt và phóng chéo lên, mặt kính nở to nhìn kỹ, xong lùi về",
  spec: spec(DUR, {
    root: { o: "12 12", tx: lia((g) => Math.cos(g) - 0.15), ty: lia(Math.sin), r: "80G 0, 265S 12, 450S -11, 600S 2, 700G 0" },
    kinh: { o: "15.52 15.52", s: "500G 1, 560S .96, 690O 1.14, 800G 1.13, 1010G 1" },
  }),
  ve: goc.ve,
};
