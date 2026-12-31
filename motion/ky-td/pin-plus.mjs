import { spec, doc, ghi } from "./_td.mjs";
import goc from "../ky/pin-plus.mjs";
const DUR = 980, T0 = 195, T1 = 605, H = 0.2, da = doc("r", `160S -9, ${T0}L -9`, DUR);
// Lộn một vòng với tốc độ gần đều, mềm ở hai đầu: không khung hình nào quay quá 21 độ.
const deu = (u) => (u < H ? (u * u) / (2 * H) : u > 1 - H ? 1 - H - (1 - u) ** 2 / (2 * H) : u - H / 2) / (1 - H);
export default {
  y: "Dấu cộng vặn ngược thu nhỏ làm cây ghim thót người lấy đà, rồi bật to xoay mạnh, cây ghim căng phồng bật khỏi mặt đất, lộn theo trọn một vòng trên không, cắm phập mũi nhọn xuống, bẹp nhẹ rồi đứng yên",
  spec: spec(DUR, {
    // Cả cây ghim lộn quanh điểm ngay dưới đầu ghim; bẹp và phồng tính từ mũi nhọn nên nằm ở than.
    root: { o: "12 11.3", r: ghi((t) => (t <= T0 ? da(t) : t >= T1 ? 360 : -9 + 369 * deu((t - T0) / (T1 - T0))), DUR), ty: `${T0}L 0, 395O -3.6, 435L -3.6, ${T1}F 0` },
    than: { o: "12 22.6667", sx: `160S 1.06, ${T0}L 1.06, 340O 1.12, 440L 1.12, ${T1}G 1, ${T1 + 65}O 1.07, ${T1 + 190}G .985, ${T1 + 310}G 1`, sy: `160S .83, ${T0}L .83, 340O 1.06, 440L 1.06, ${T1}G 1, ${T1 + 65}O .84, ${T1 + 190}G 1.025, ${T1 + 310}G 1` },
    dau: { o: "12 10.3333", up: "than", deu: 90, r: `160S -40, ${T0}L -40, 460S 98, 640G 88, 800G 90`, s: `160S .8, ${T0}L .8, 380O 1.22, 460L 1.22, 640G .92, 800G 1` },
  }, { tron: true }),
  ve: goc.ve,
};
