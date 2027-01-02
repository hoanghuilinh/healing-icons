import { doiToa } from "../ky/menu-3.mjs";
const { spec, ve } = doiToa(1060, {
  tren: { tx: "115S 2.6, 360S -15.6, 465S -14.6, 500L -14.6, 730S 1.3, 900S 0" },
  duoi: { tx: "145S -2.6, 395S 15.6, 500S 14.6, 535L 14.6, 765S -1.3, 935S 0" },
  giua: { r: "175L 0, 400S -21, 470S -17, 545L -17, 770S 9, 960S 0" },
});
export default {
  y: "Hai toa tàu tránh nhau: hai vạch ngắn lùi lấy đà rồi phóng ngược chiều vút qua nhau chạy lố ra ngoài khung, luồng gió xoáy giật vạch dài ở giữa xoay nghiêng hẳn, khựng một nhịp, rồi hai toa phóng trả về, vạch dài xoay ngược lại rồi nằm ngang",
  spec, ve,
};
