import { spec, net } from "./_dung.mjs";
import { veVach } from "./menu.mjs";
// ===== Hai toa ngắn chạy ngược chiều vút qua nhau, luồng gió xoáy làm thanh dài ở giữa xoay =====
/** tren, duoi: mốc hai toa (tx); giua: mốc thanh dài (r quanh tâm). */
export const doiToa = (dur, { tren, duoi, giua }) => ({
  spec: spec(dur, { tren: { o: "17 5", ...tren }, duoi: { o: "7 19", ...duoi }, giua: { o: "12 12", ...giua } }),
  ve: veVach([(c) => net("tren", "M13 5H21", c), (c) => net("giua", "M3 12H21", c), (c) => net("duoi", "M3 19H11", c)], [1], [0, 2]),
});
export default {
  y: "Hai toa tàu tránh nhau: hai vạch ngắn lùi lấy đà rồi phóng ngược chiều vút qua nhau sang hẳn đầu bên kia, luồng gió xoáy giật vạch dài ở giữa xoay nghiêng, khựng một nhịp, rồi hai toa phóng trả về, vạch dài xoay ngược lại rồi nằm ngang",
  ...doiToa(920, {
    tren: { tx: "100S .9, 300S -10.6, 410S -10, 430L -10, 610S .9, 760S 0" },
    duoi: { tx: "130S -.9, 335S 10.6, 445S 10, 465L 10, 645S -.9, 795S 0" },
    giua: { r: "150L 0, 345S -15, 400S -12, 470L -12, 660S 5, 830S 0" },
  }),
};
