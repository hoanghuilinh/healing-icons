import { hopO } from "./square-grid.mjs";
// t: cột dài bên trái, p: cột ngắn bên phải. Hai cột treo từ nóc, chỉ đáy chạy lên xuống nên không thành biểu đồ cột.
export const HAI = { t: [7.6667, 7.6667, 10, 16.3333], p: [14, 7.6667, 16.3333, 11] };
export const HAIF = { t: [7, 7, 9.6667, 17], p: [14.3333, 7, 17, 11] };
const R = hopO(950, HAI, HAIF, {
  p: { y1: "4S -.8, 8S 1.6, 11L 1.6, 18F 6.2, 21S 4.9, 24S 5.3333, 28L 5.3333, 37S -1, 43S .3, 49S 0", y0: "8L 0, 18S .7, 22S 0, 30L 0, 37S -.9, 44S 0" },
  t: { y1: "4S .9, 8S -1.6, 11L -1.6, 18F -6, 21S -4.9, 24S -5.3333, 28L -5.3333, 37F 1, 43S -.3, 49S 0", y0: "8L 0, 18S -1, 23S 0, 30L 0, 37S .6, 44S 0" },
}, { sai: 0.5, yen: 0.2, root: { o: "12 12", r: "4S -3, 8S 1.5, 11L 1.5, 19S 9, 23S 6, 28L 7, 38S -6, 45S 1.5, 51S 0", ty: "11L 0, 18S .9, 23S 0, 31L 0, 37S 1.1, 44S -.2, 50S 0" } });
export default {
  y: "Ròng rọc: hai cột như hai thùng hàng treo chung một sợi dây, cột phải tuột một nấc, khựng, rồi rơi tuột xuống đáy kéo cột trái rút ngắn lên, hộp trĩu nghiêng về bên nặng, đứng một nhịp rồi cột trái rơi trả lại vai, hộp nghiêng ngược rồi cân",
  spec: R.spec, ve: R.ve,
};
