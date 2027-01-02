import { spec } from "./_td.mjs";
import goc from "../ky/heart-broken.mjs";
const DUR = 960, o = "12 20.4507", A = 180, B = 556, HIEN = `0L 0, ${A}L 0, ${A + 0.6}L 1, ${B - 0.6}L 1, ${B}L 0`; // phần ẩn đặt sớm 0,6 ms vì track() tự giữ nó thêm 1 ms, nếu không lớp mờ bị chồng sậm
export default {
  y: "Tim thót lại, vết nứt chạy xuống tận đáy rồi nửa phải gãy rời, ngả ra rơi tụt qua đáy khung, nửa trái giật nảy lên vì hụt, lao xuống đuổi theo, hai nửa đập khớp vào nhau ở dưới thấp rồi quả tim lành lại bật lên về chỗ",
  spec: spec(DUR, {
    root: { o, sx: `130S .93, ${A + 60}S 1`, sy: `130S 1.03, ${A + 60}S 1` },
    yen: { o, op: `0L 1, ${A - 0.6}L 1, ${A}L 0, ${B}L 0, ${B + 0.6}L 1`, ty: `${A + 2}L 0, ${B}L 5.2, ${B + 50}O 5.6, 735S -.7, 870S 0`, sy: `${B}L 1, ${B + 50}O .88, 690S 1.05, 800S .985, 900S 1`, sx: `${B}L 1, ${B + 50}O 1.05, 690S .97, 800S 1.01, 900S 1` },
    trai: { o, op: HIEN, r: `${A}L 0, 330O -10, 430S -8.5, ${B}F 0`, tx: `${A}L 0, 330O -1.9, 430S -1.9, ${B}F 0`, ty: `${A}L 0, 320O -2.2, ${B}F 5.2` },
    phai: { o, op: HIEN, r: `${A}L 0, 300S 15, 430S 18, ${B}F 0`, tx: `${A}L 0, 300S 1.5, 430S 1.7, ${B}F 0`, ty: `${A}L 0, 380F 5.2, 440O 4.5, ${B}S 5.2` },
    nut2: { o, up: "yen", op: `0L 0, 75L 0, 75.6L 1, ${A}L 1, ${A + 0.6}L 0, ${B}L 0, ${B + 0.6}L 1, 760L 1, 760.6L 0`, d: `0L 1, 75L 1, ${A - 5}G 0, ${B + 30}L 0, 760S 1` },
  }, { tron: true }),
  ve: goc.ve,
};
