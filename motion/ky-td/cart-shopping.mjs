import { spec } from "./_td.mjs";
import goc from "../ky/cart-shopping.mjs";
export default {
  y: "Xe đẩy lùi lấy đà, phóng vọt sang phải nhấc bổng bánh trước, rồi phanh cháy: cả xe chổng ngược đuôi quanh bánh trước, tay đẩy vọt qua nóc khung, bánh sau rơi phịch xuống, xe lùi về chỗ",
  spec: spec(1000, {
    // Gốc ở chỗ bánh trước chạm đất (chổng đuôi); "nang" có gốc ở bánh sau (bốc đầu).
    root: { o: "18.6667 22.6667", tx: "115S -1.1, 310S 2.6, 460S .8, 530S .7, 800S -.3, 900S 0", r: "300L 0, 450O 15.5, 520S 15, 655F 0, 725S 1.6, 800S 0" },
    nang: { o: "5.3333 22.6667", r: "90L 0, 215S -8, 315S 0" },
    banh: { o: "12 21.3333", up: "nang" },
    xe: { o: "12 18.6667", up: "nang", k: "115S 4, 250S -6, 440S 3, 655S 0", sy: "115S .96, 220S 1, 640L 1, 720S .91, 880S 1", sx: "640L 1, 720S 1.02, 880S 1" },
  }),
  ve: goc.ve,
};
