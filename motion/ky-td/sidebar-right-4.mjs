import { cuonDanhSach } from "../ky/sidebar-right-4.mjs";
import { gon } from "../ky/layout-move-to-bottom.mjs";
export default {
  y: "Quay trống danh bạ: ba vạch trong thanh bên nhích xuống lấy đà rồi cuộn vù lên trọn một vòng, vạch nào chui khuất vào nóc thì trồi lên lại từ đáy, cả hộp tuột hẳn xuống như thang máy trong lúc danh sách chạy lên, trống khựng lại đúng nấc thì hộp vọt về quá một chút rồi yên",
  ...gon(cuonDanhSach(1040, {
    cuon: "130S -.07, 150L -.07, 610S 1.06, 750S .98, 870S 1",
    ca: { ty: "130S -1, 155L -1, 500S 5.2, 560L 5.2, 765S -1.4, 890S .35, 990S 0" },
  })),
};
