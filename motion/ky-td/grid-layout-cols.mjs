import { cuaThang, VE } from "../ky/grid-layout-cols.mjs";
export default {
  y: "Thang máy chạy: hai cánh mở toang ra ngoài khung, chờ một nhịp rồi khép đánh cộp, cả buồng thang rùn xuống rồi vọt lên tầng trên khỏi nóc, rơi về lún sàn, cửa nẩy hở một cái",
  spec: cuaThang(1000, "4S .5, 13O -5.6, 17L -5.6, 24F .85, 41L .85, 47S -1, 54S 0", "4L 0, 13O -1.1, 17L -1.1, 24F 0", {
    ty: "23L 0, 27O 1, 29S .8, 35O -5.3, 38L -5.3, 43F .9, 50S -.3, 57S 0", sy: "23L 1, 27O .92, 30S 1, 33S 1.05, 38S 1, 42L 1, 44O .93, 51S 1.01, 57S 1", sx: "42L 1, 44O 1.03, 51S 1",
  }), ve: VE,
};
