import { spec, net, mang, khoet } from "./_dung.mjs";
const VONG = "M9 16.25C13.0041 16.25 16.25 13.0041 16.25 9C16.25 4.99594 13.0041 1.75 9 1.75C4.99594 1.75 1.75 4.99594 1.75 9C1.75 13.0041 4.99594 16.25 9 16.25Z", DIA = "M9 1C4.589 1 1 4.589 1 9s3.589 8 8 8 8-3.589 8-8S13.411 1 9 1Z";
const TICH = "M5.75 9.25L8 11.75L12.25 6.25";
const RANH = `<path data-part="tich" fill="none" stroke="#000" stroke-width="1.49" stroke-linecap="round" stroke-linejoin="round" d="${TICH}"/>`;
// Nét tích chỉ rút còn một nửa (vẫn là dấu tích nhỏ) rồi vẽ ra, nên mặt vòng không lúc nào trống trơn.
// Rãnh ở Fill rộng 1,49: ở 1,5 trình duyệt làm tròn mép mặt nạ lệch hình gốc vài điểm ảnh.
export default {
  y: "Nét tích rút ngắn lấy đà rồi quất ra dài hết nét, vòng tròn thu lại và bật nở đúng lúc nét tới đích",
  spec: spec(800, {
    vong: { o: "9 9", s: "150O .95, 285L .95, 410O 1.1, 610G .985, 750G 1" },
    tich: { o: "8 11.75", d: "140O .44, 165L .44, 320S 0", r: "150O -12, 320S 3, 550G 0", s: "150O .93, 320S 1, 415O 1.17, 610G .98, 750G 1", tx: "165L 0, 320S -.15, 400O -.35, 610G 0", ty: "165L 0, 320S .1, 400O .25, 610G 0" },
  }, { tron: true }),
  ve: {
    outline: net("vong", VONG) + net("tich", TICH, 2),
    "outline-duo": mang("vong", VONG, 2, 'opacity=".3"') + net("vong", VONG) + net("tich", TICH),
    fill: khoet(RANH, mang("vong", DIA)),
    "fill-duo": mang("vong", DIA, 2, 'opacity=".4"') + net("tich", TICH),
  },
};
