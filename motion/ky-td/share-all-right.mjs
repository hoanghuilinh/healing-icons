import { muiLon, veMuiLon } from "../ky/share-all-left.mjs";
import { HINH } from "../ky/share-all-right.mjs";
const DUR = 1050, B = muiLon(DUR, {
  lon: { tx: "216.667S -4.5, 333.333L -4.5, 500S 3, 566.667L 3, 766.667S -.6, 916.667S 0" },
  duoi: { x: "216.667S 1, 333.333L 1, 466.667S -2, 566.667L -2, 766.667S 0", y: "216.667S 1.5, 333.333L 1.5, 466.667S -8, 566.667L -8, 716.667F 2, 766.667L 2, 916.667S 0" },
  phu: { tx: "216.667S -5.6, 316.667L -5.6, 433.333S 1.8, 483.333L 1.8, 533.333O 3.5, 600L 3.5, 766.667S -.5, 916.667S 0" },
}, -1);
export default {
  y: "Mũi lớn kéo cả mình lẫn dấu phụ lùi hẳn ra sau như giương nỏ hết cỡ, buông ra dấu phụ phóng trước, mũi lớn bay thẳng đuôi đuổi kịp húc thêm một cú đẩy nó đi xa nữa, rồi đuôi quật xuống đất phanh lại, cả hai trôi về",
  spec: B.spec, ve: veMuiLon(B.nac, HINH, -1),
};
