import { hichDong } from "../ky/bullet-list.mjs";
const { spec, ve } = hichDong(980, {
  cham: "100S -1.9, 120L -1.9, 240F 5.6, 275L 5.6, 490G -1.2, 640S .3, 750S 0",
  dau: "226L 0, 335O 7.4, 365L 7.4, 560G -1.4, 700S .4, 810S 0", cuoi: "232L 0, 335O 5.2, 370L 5.2, 575G -1, 710S .3, 815S 0", phu: 0.72, tre: [34, 150],
});
export default { y: "Hích đầu dòng: chấm của mục một lùi khỏi khung lấy đà rồi húc mạnh vào đầu dòng, dòng chữ bị dồn ngắn lại phóng ra ngoài khung bên phải, cú giật truyền xuống dòng dưới, rồi bật giãn về, kế đó chấm của mục hai làm y như vậy, như đọc tới đâu điểm tới đó", spec, ve };
