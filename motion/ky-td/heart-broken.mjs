import { spec } from "./_td.mjs";
import { net, AN } from "../ky/_dung.mjs";
import goc from "../ky/heart-broken.mjs";
const DUR = 920, o = "12 20.4507", A = 180, B = 500, HIEN = `0L 0, ${A}L 0, ${A + 0.6}L 1, ${B - 0.6}L 1, ${B}L 0`; // phần ẩn đặt sớm 0,6 ms vì track() tự giữ nó thêm 1 ms, nếu không lớp mờ bị chồng sậm
// Mép gãy của nửa phải: trùng khít vết nứt của nửa trái lúc hai nửa còn khít, nên tách ra hay khớp lại đều không nháy.
const MEP = "M12 5.96L9.3333 9.3333L14.6667 12L12 14.6667V20.4507";
export default {
  y: "Tim thót lại, vết nứt chạy xuống tận đáy rồi nửa phải gãy rời, ngả ra rơi tụt qua đáy khung, nửa trái giật nảy lên vì hụt, lao xuống đuổi theo, hai nửa đập khớp vào nhau ở dưới thấp rồi quả tim lành lại bật lên về chỗ",
  spec: spec(DUR, {
    root: { o, sx: `130S .93, ${A + 60}S 1`, sy: `130S 1.03, ${A + 60}S 1` },
    yen: { o, op: `0L 1, ${A - 0.6}L 1, ${A}L 0, ${B}L 0, ${B + 0.6}L 1`, ty: `${A + 2}L 0, ${B}L 5.2, ${B + 50}O 5.6, 680S -.7, 815S 0`, sy: `${B}L 1, ${B + 50}O .88, 635S 1.05, 745S .985, 845S 1`, sx: `${B}L 1, ${B + 50}O 1.05, 635S .97, 745S 1.01, 845S 1` },
    trai: { o, op: HIEN, r: `${A}L 0, 290O -10, 375S -9, 415S -8.5, ${B}F 0`, tx: `${A}L 0, 290O -1.9, 415S -1.9, ${B}F 0`, ty: `${A + 30}L 0, 315O -2, 455F 5, ${B}L 5.2` },
    phai: { o, op: HIEN, r: `${A}L 0, 290O 16, 375S 18, 405S 17.5, ${B}F 0`, tx: `${A}L 0, 290O 1.5, 405S 1.7, ${B}F 0`, ty: `${A + 20}L 0, 345F 5, 385O 4.6, 455S 5, ${B}L 5.2` },
    nut2: { o, up: "yen", op: `0L 0, 75L 0, 75.6L 1, ${A}L 1, ${A + 0.6}L 0, ${B}L 0, ${B + 0.6}L 1, 705L 1, 705.6L 0`, d: `0L 1, 75L 1, ${A - 5}G 0, ${B + 30}L 0, 705S 1` },
  }, { tron: true }),
  ve: { ...goc.ve, outline: net("phai", MEP, 2, AN) + goc.ve.outline, "outline-duo": goc.ve["outline-duo"] + net("phai", MEP, 1, AN) },
};
